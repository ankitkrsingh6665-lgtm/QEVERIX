package com.softaura.com.softaura.payment.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.payment.PaymentStatus;
import com.softaura.com.softaura.payment.entity.Payment;
import com.softaura.com.softaura.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping(ApiEndpoints.Payment.Base)
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // tighten later in prod
public class PaymentController {

    private final PaymentService paymentService;

    // ---------------- START FREE TRIAL ----------------

    @PostMapping(ApiEndpoints.Payment.start_trail)
    public ResponseEntity<InternProfile> startTrial(
            Authentication authentication
    ) {

        log.info("API request: start free trial");

        InternProfile result =
                paymentService.startFreeTrial(authentication);

        return ResponseEntity
                .status(HttpStatus.CREATED) // 201
                .body(result);
    }

    // ---------------- START PAYMENT ----------------

    @PostMapping(ApiEndpoints.Payment.start_payments)
    public ResponseEntity<Payment> startPayment(
            Authentication authentication
    ) {

        log.info("API request: start payment");

        Payment payment =
                paymentService.startPayment(authentication);

        return ResponseEntity
                .status(HttpStatus.CREATED) // 201
                .body(payment);
    }

    @PostMapping(ApiEndpoints.Payment.payment_status)

    public ResponseEntity<Payment> confirmPayment (Authentication authentication){
        log.info("APT request: confirm payment");
        Payment payment =
                paymentService.confirmPayment(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(payment);
    }
}
