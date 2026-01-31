package com.softaura.com.softaura.sprint.repository;

import com.softaura.com.softaura.sprint.entity.Sprint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SprintRepository extends JpaRepository<Sprint, Long> {

    @Query("""
       SELECT s FROM Sprint s
       WHERE :today BETWEEN s.startDate AND s.endDate
    """)
    Optional<Sprint> findCurrentSprint(@Param("today") LocalDate today);


    @Query("""
    SELECT COUNT(s) > 0
    FROM Sprint s
    WHERE s.startDate <= :endDate
      AND s.endDate >= :startDate
""")
    boolean existsByDateOverlap(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );


    List<Sprint> findAllByOrderByStartDateDesc();

}

