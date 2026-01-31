package com.softaura.com.softaura.certificate.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "intern_certificates")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternCertificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long internId;

    @Column(nullable = false)
    private String title; // e.g. Java Backend Internship

    @Column(nullable = false)
    private String issuedBy; // SoftAura

    private LocalDate issuedDate;

    // eligibility based on performance
    @Column(nullable = false)
    private boolean eligible;

    // admin final approval
    @Column(nullable = false)
    private boolean issued;

    // PDF path or URL
    private String certificateUrl;
}
