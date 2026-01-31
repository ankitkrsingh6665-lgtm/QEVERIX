package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.certificate.entity.InternCertificate;

public interface AdminCertificateService {

    InternCertificate issueCertificate(Long certificateId);
}
