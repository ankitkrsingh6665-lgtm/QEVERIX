package com.softaura.com.softaura.intern.service;

import com.softaura.com.softaura.common.exception.TrialExpiredException;
import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.intern.dto.UpdateInternProfileRequest;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.intern.repository.InternProfileRepository;
import com.softaura.com.softaura.payment.PaymentStatus;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class InternProfileServiceImpl implements InternProfileService {

    private final InternProfileRepository repository;

    private static final String BASE_UPLOAD_DIR =
            System.getProperty("user.dir") + "/uploads/intern";

    // ---------------- GET PROFILE ----------------

    @Override
    public InternProfile getMyProfile(Authentication authentication) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        log.info("Fetching intern profile for internId={}", internId);

        InternProfile profile = repository.findByInternId(internId)
                .orElseGet(() -> {
                    log.info("Intern profile not found, creating new one");

                    InternProfile p = new InternProfile();
                    p.setInternId(internId);
                    p.setFullName(principal.getFullName());
                    p.setEmail(principal.getEmail());
                    p.setMobile(principal.getMobile());

                    return repository.save(p);
                });

        // ✅ ADDITION (no existing logic changed)
        startTrialIfEligible(profile);
        validateTrialAccess(profile);

        return profile;
    }

    // ---------------- UPDATE PROFILE ----------------

    @Override
    public InternProfile updateProfile(
            UpdateInternProfileRequest request,
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        InternProfile profile = repository.findByInternId(internId)
                .orElseThrow(() ->
                        new RuntimeException("Intern profile not found"));

        profile.setDomain(request.getDomain());
        profile.setSkills(request.getSkills());
        profile.setUniversity(request.getUniversity());
        profile.setLocation(request.getLocation());

        return repository.save(profile);
    }

    // ---------------- UPLOAD RESUME ----------------

    @Override
    public String uploadResume(
            MultipartFile file,
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        InternProfile profile = repository.findByInternId(internId)
                .orElseThrow(() ->
                        new RuntimeException("Intern profile not found"));

        try {
            String dirPath = BASE_UPLOAD_DIR + "/" + internId;
            Files.createDirectories(Path.of(dirPath));

            String filePath = dirPath + "/resume.pdf";
            file.transferTo(new File(filePath));

            profile.setResumeUrl(filePath);
            repository.save(profile);

            log.info("Resume uploaded for internId={}", internId);

            return filePath;

        } catch (Exception e) {
            log.error("Resume upload failed for internId={}", internId, e);
            throw new RuntimeException("Failed to upload resume");
        }
    }

    // ---------------- TRIAL MANAGEMENT ----------------

    private void startTrialIfEligible(InternProfile profile) {

        if (profile.getTrialStartDate() != null) {
            return; // Trial already started
        }

        LocalDateTime now = LocalDateTime.now();

        profile.setTrialStartDate(now);
        profile.setTrialEndDate(now.plusDays(3));
        profile.setPaymentStatus(PaymentStatus.valueOf("TRIAL"));

        repository.save(profile);

        log.info("Trial started for internId={}", profile.getInternId());
    }


    private void validateTrialAccess(InternProfile profile) {

        if (profile.getPaymentStatus() == PaymentStatus.TRIAL &&
                profile.getTrialEndDate() != null &&
                profile.getTrialEndDate().isBefore(LocalDateTime.now())) {

            throw new TrialExpiredException(
                    "Trial expired. Please complete payment to continue."
            );
        }
    }
}
