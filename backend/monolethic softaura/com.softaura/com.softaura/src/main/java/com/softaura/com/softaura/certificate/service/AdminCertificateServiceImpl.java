package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.certificate.entity.InternCertificate;
import com.softaura.com.softaura.certificate.repository.InternCertificateRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class AdminCertificateServiceImpl
        implements AdminCertificateService {

    private final InternCertificateRepository certificateRepository;

    @Override
    @Transactional
    public InternCertificate issueCertificate(Long certificateId) {

        InternCertificate cert =
                certificateRepository.findById(certificateId)
                        .orElseThrow(() ->
                                new IllegalStateException(
                                        "Certificate not found with id: " + certificateId
                                )
                        );

        // 🔒 Eligibility check
        if (!cert.isEligible()) {
            throw new IllegalStateException(
                    "Certificate is not eligible for issuing"
            );
        }

        // 🔁 Already issued check
        if (cert.isIssued()) {
            return cert; // idempotent
        }

        cert.setIssued(true);
        cert.setIssuedDate(LocalDate.now());

        return certificateRepository.save(cert);
    }
}
