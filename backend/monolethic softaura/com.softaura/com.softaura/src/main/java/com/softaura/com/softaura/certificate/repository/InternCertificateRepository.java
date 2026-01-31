package com.softaura.com.softaura.certificate.repository;

import com.softaura.com.softaura.certificate.entity.InternCertificate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InternCertificateRepository
        extends JpaRepository<InternCertificate, Long> {

    List<InternCertificate> findByInternId(Long internId);
}
