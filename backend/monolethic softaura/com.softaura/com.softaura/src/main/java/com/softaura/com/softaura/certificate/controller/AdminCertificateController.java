package com.softaura.com.softaura.certificate.controller;

import com.softaura.com.softaura.certificate.entity.InternCertificate;
import com.softaura.com.softaura.certificate.service.AdminCertificateService;
import com.softaura.com.softaura.config.ApiEndpoints;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiEndpoints.Admin.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class AdminCertificateController {

    private final AdminCertificateService adminCertificateService;

    @PostMapping("/certificates/{id}/issue")
    public InternCertificate issueCertificate(
            @PathVariable Long id
    ) {
        return adminCertificateService.issueCertificate(id);
    }
}
