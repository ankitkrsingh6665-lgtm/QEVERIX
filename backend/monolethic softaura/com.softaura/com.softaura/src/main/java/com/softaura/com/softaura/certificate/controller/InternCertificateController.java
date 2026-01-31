package com.softaura.com.softaura.certificate.controller;

import com.softaura.com.softaura.certificate.dto.InternCertificateResponse;
import com.softaura.com.softaura.certificate.service.InternCertificateService;
import com.softaura.com.softaura.config.ApiEndpoints;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiEndpoints.Intern.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class InternCertificateController {

    private final InternCertificateService internCertificateService;

    /* =====================
       1️⃣ LIST CERTIFICATES
       ===================== */
    @GetMapping(ApiEndpoints.Intern.certificate)
    public ResponseEntity<List<InternCertificateResponse>> getMyCertificates(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                internCertificateService.getMyCertificates(authentication)
        );
    }

    /* =====================
       2️⃣ DOWNLOAD CERTIFICATE PDF
       ===================== */
    @GetMapping("/certificates/{id}/download")
    public ResponseEntity<byte[]> downloadCertificate(
            @PathVariable Long id,
            Authentication authentication
    ) {

        byte[] pdf =
                internCertificateService
                        .downloadCertificate(id, authentication);

        return ResponseEntity.ok()
                .header(
                        "Content-Disposition",
                        "attachment; filename=certificate.pdf"
                )
                .header("Content-Type", "application/pdf")
                .body(pdf);
    }
}
