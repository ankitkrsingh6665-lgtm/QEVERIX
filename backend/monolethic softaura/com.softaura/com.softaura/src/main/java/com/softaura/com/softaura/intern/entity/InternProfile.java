package com.softaura.com.softaura.intern.entity;

import com.softaura.com.softaura.payment.PaymentStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "intern_profiles")
public class InternProfile {

    @Id
    private Long internId;   // SAME AS users.id

    private String fullName;
    private String email;
    private String mobile;

    private String domain;
    private String skills;
    private String university;
    private String location;

    private String resumeUrl;

    // 🔐 Trial & Payment
    @Column(name = "trial_start_date")
    private LocalDateTime trialStartDate;

    @Column(name = "trial_end_date")
    private LocalDateTime trialEndDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status")
    private PaymentStatus paymentStatus;

    // ===============================
    // ✅ DOMAIN / BUSINESS METHODS
    // ===============================

    /**
     * Activate 3-day free trial
     */
    public void activateTrial() {
        this.trialStartDate = LocalDateTime.now();
        this.trialEndDate = LocalDateTime.now().plusDays(3);
        this.paymentStatus = PaymentStatus.TRIAL;
    }

    /**
     * Mark payment as completed
     */
    public void markPaid() {
        this.paymentStatus = PaymentStatus.PAID;
    }

    /**
     * Check if trial is currently active
     */
    public boolean isTrialActive() {
        return trialEndDate != null
                && LocalDateTime.now().isBefore(trialEndDate);
    }

    /**
     * Check if user has access (trial or paid)
     */
    public boolean hasAccess() {
        return paymentStatus == PaymentStatus.PAID || isTrialActive();
    }
}
