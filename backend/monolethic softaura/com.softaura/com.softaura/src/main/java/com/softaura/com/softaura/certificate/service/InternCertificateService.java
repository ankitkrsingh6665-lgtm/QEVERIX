package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.certificate.dto.InternCertificateResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface InternCertificateService {

    // 1️⃣ List certificates
    List<InternCertificateResponse> getMyCertificates(
            Authentication authentication
    );

    // 2️⃣ Download certificate PDF
    byte[] downloadCertificate(
            Long certificateId,
            Authentication authentication
    );
}
