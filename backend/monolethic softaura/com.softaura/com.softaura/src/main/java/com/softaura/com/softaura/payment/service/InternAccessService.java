package com.softaura.com.softaura.payment.service;

import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.payment.PaymentStatus;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Slf4j
@Service
public class InternAccessService {

    public void validateInternAccess(InternProfile profile) {

        if (profile == null) {
            log.error("Intern profile is null");
            throw new RuntimeException("Intern profile not found");
        }

        PaymentStatus status = profile.getPaymentStatus();

        // ✅ PAID → always allow
        if (status == PaymentStatus.PAID) {
            log.debug("Access granted: PAID user internId={}", profile.getInternId());
            return;
        }

        // ✅ TRIAL → allow only if not expired
        if (status == PaymentStatus.TRIAL) {

            if (profile.getTrialEndDate() == null) {
                log.warn("Trial end date missing for internId={}", profile.getInternId());
                throw new RuntimeException("Trial configuration error. Please contact support.");
            }

            if (profile.getTrialEndDate().isAfter(LocalDateTime.now())) {
                log.debug("Access granted: TRIAL active internId={}", profile.getInternId());
                return;
            }

            log.info("Trial expired for internId={}", profile.getInternId());
        }

        // ❌ BLOCK everything else
        throw new RuntimeException(
                "Trial expired. Please complete payment to continue."
        );
    }
}
