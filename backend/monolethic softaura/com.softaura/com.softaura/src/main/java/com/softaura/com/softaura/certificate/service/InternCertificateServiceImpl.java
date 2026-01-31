package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.certificate.dto.CertificatePdfData;
import com.softaura.com.softaura.certificate.dto.InternCertificateResponse;
import com.softaura.com.softaura.certificate.entity.InternCertificate;
import com.softaura.com.softaura.certificate.repository.InternCertificateRepository;
import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.intern.repository.InternProfileRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InternCertificateServiceImpl
        implements InternCertificateService {

    private final InternCertificateRepository certificateRepository;
    private final CertificateEligibilityService eligibilityService;
 private final InternProfileRepository internProfileRepository;
    private final PdfGeneratorService pdfGeneratorService;


    @Override
    public List<InternCertificateResponse> getMyCertificates(
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        // ✅ AUTO-CREATE CERTIFICATE IF ELIGIBLE
        ensureCertificateExists(internId);

        List<InternCertificate> certificates =
                certificateRepository.findByInternId(internId);

        return certificates.stream()
                .map(cert -> InternCertificateResponse.builder()
                        .id(cert.getId())
                        .title(cert.getTitle())
                        .issuedBy(cert.getIssuedBy())
                        .issuedDate(cert.getIssuedDate())
                        .eligible(cert.isEligible())
                        .issued(cert.isIssued())
                        .certificateUrl(cert.getCertificateUrl())
                        .build()
                )
                .toList();
    }

    @Transactional
    public void ensureCertificateExists(Long internId) {

        boolean eligible =
                eligibilityService.isEligible(internId);

        if (!eligible) {
            return;
        }

        boolean exists =
                certificateRepository
                        .findByInternId(internId)
                        .stream()
                        .anyMatch(InternCertificate::isEligible);

        if (exists) {
            return;
        }

        InternCertificate certificate =
                InternCertificate.builder()
                        .internId(internId)
                        .title("Java Backend Internship")
                        .issuedBy("Qeverix")
                        .eligible(true)
                        .issued(false)
                        .build();

        certificateRepository.save(certificate);
    }

    @Override
    public byte[] downloadCertificate(
            Long certificateId,
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        InternProfile profile =
                internProfileRepository
                        .findByInternId(internId)
                        .orElseThrow(() ->
                                new IllegalStateException(
                                        "Intern profile not found for certificate"
                                )
                        );

        InternCertificate cert =
                certificateRepository.findById(certificateId)
                        .orElseThrow(() ->
                                new IllegalStateException("Certificate not found")
                        );

        // 🔐 Ownership check (optional but OK)
        if (!cert.getInternId().equals(internId)) {
            throw new IllegalStateException("Access denied");
        }

        // 🔒 Issue check
        if (!cert.isIssued()) {
            throw new IllegalStateException(
                    "Certificate not issued yet"
            );
        }

        // ✅ BUILD DTO (NO CASTING)
        CertificatePdfData pdfData =
                CertificatePdfData.builder()
                        .internName(profile.getFullName()) // later profile se
                        .certificateTitle(cert.getTitle())
                        .issuedBy("QEVRIX")
                        .issuedDate(cert.getIssuedDate())
                        .certificateId("QEVERIX" + cert.getId())
                        .build();

        // ✅ CALL SERVICE DIRECTLY
        return pdfGeneratorService.generateCertificatePdf(pdfData);
    }
}