//package com.softaura.com.softaura.auth.repository;
//
//import com.softaura.com.softaura.intern.entity.InternProfile;
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import java.util.List;
//import java.util.Optional;
//
//public interface internProfileRepository extends JpaRepository<InternProfile , Long> {
//
//    Optional<InternProfile> findByInternId(Long internid);
//
//    Optional<InternProfile> findByEmail(String email);
//
//    // find intern by domain
//
//    List<InternProfile> findByDomain(String domain);
//
//}
