package com.softaura.com.softaura.payment.entity;
import com.softaura.com.softaura.payment.PaymentStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long internId;

    private Double amount;

    @Enumerated(EnumType.STRING)
    private PaymentStatus status;

    private String provider; // RAZORPAY / STRIPE / MANUAL

    private String transactionId;

    private LocalDateTime createdAt;

    private LocalDateTime paidAt;
}
