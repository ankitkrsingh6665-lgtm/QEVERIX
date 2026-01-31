package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.certificate.dto.CertificatePdfData;

public interface PdfGeneratorService {
    byte [] generateCertificatePdf (CertificatePdfData data);


    }

