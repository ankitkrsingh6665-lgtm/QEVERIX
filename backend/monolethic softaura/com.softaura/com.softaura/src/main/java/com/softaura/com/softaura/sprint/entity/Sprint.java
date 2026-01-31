package com.softaura.com.softaura.sprint.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name ="sprints")
@RequiredArgsConstructor
@AllArgsConstructor
@Builder
public class Sprint {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private LocalDate startDate;
    private LocalDate endDate;

    //private String status;
    private LocalDateTime lockAt;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;


}
