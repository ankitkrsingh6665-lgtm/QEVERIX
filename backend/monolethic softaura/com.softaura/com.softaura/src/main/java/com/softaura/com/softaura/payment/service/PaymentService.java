package com.softaura.com.softaura.payment.service;

import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.intern.repository.InternProfileRepository;
import com.softaura.com.softaura.payment.entity.Payment;
import com.softaura.com.softaura.payment.repository.PaymentRepository;
import com.softaura.com.softaura.payment.PaymentStatus;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final InternProfileRepository internProfileRepository;
    private final PaymentRepository paymentRepository;

    private static final double INTERN_PLAN_AMOUNT = 1999.0;

    // ---------------- FREE TRIAL ----------------

    public InternProfile startFreeTrial(Authentication authentication) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        log.info("Starting free trial for internId={}", internId);

        InternProfile profile = internProfileRepository
                .findByInternId(internId)
                .orElseThrow(() ->
                        new RuntimeException("Intern profile not found"));

        // 🚫 Trial already used or payment already exists
        if (profile.getPaymentStatus() != null) {
            throw new RuntimeException("Trial already started or payment exists");
        }

        // ✅ Activate trial (entity-level logic)
        profile.activateTrial();

        InternProfile savedProfile =
                internProfileRepository.save(profile);

        log.info(
                "Free trial activated for internId={} till {}",
                internId,
                savedProfile.getTrialEndDate()
        );

        return savedProfile;
    }

    // ---------------- START PAID PAYMENT ----------------

    public Payment startPayment(Authentication authentication) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        log.info("Starting payment for internId={}", internId);

        // 🔎 Ensure intern profile exists
        internProfileRepository.findByInternId(internId)
                .orElseThrow(() ->
                        new RuntimeException("Intern profile not found"));

        Payment payment = Payment.builder()
                .internId(internId)
                .amount(INTERN_PLAN_AMOUNT)
                .status(PaymentStatus.PENDING)
                .provider("RAZORPAY")
                .createdAt(LocalDateTime.now())
                .build();

        Payment savedPayment = paymentRepository.save(payment);

        log.info(
                "Payment initiated for internId={}, amount={}, status={}",
                internId,
                savedPayment.getAmount(),
                savedPayment.getStatus()
        );

        return savedPayment;
    }

    //--------------------Confirm Payment------------------------------------------------------------


    public Payment confirmPayment (Authentication authentication){
        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        Payment payment = paymentRepository.findTopByInternIdOrderByCreatedAtDesc(internId).orElseThrow(() -> new RuntimeException("No payment Found"));
      payment.setStatus(PaymentStatus.PAID);
      payment.setPaidAt(LocalDateTime.now());

      paymentRepository.save(payment);

      // Update intern profile

        InternProfile profile = internProfileRepository.findByInternId(internId).orElseThrow( () ->
                new RuntimeException( "intern profile not found"));

        profile.setPaymentStatus(PaymentStatus.valueOf("PAID"));
        profile.markPaid();

     internProfileRepository.save(profile);
     return payment;
    }
}
