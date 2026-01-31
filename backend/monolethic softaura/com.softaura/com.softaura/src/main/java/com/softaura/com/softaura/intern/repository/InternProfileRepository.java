package com.softaura.com.softaura.intern.repository;

import com.softaura.com.softaura.intern.entity.InternProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
@Repository
public interface InternProfileRepository extends JpaRepository<InternProfile ,Long> {

     Optional<InternProfile> findByInternId(Long internid);
    Optional<InternProfile> findByEmail(String email);

    // find intern by domain

    List<InternProfile> findByDomain(String domain);

}
