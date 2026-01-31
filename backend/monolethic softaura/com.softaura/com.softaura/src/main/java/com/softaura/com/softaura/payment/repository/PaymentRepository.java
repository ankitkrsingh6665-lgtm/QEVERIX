package com.softaura.com.softaura.payment.repository;

import com.softaura.com.softaura.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findTopByInternIdOrderByCreatedAtDesc(Long internId);
}
