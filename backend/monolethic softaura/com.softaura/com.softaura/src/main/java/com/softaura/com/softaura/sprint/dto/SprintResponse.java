package com.softaura.com.softaura.sprint.dto;

import lombok.*;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor

public class SprintResponse {

    private Long id;
    private String name;

    private String state;        // ACTIVE | WARNING | CRITICAL | LOCKED
    private Integer lockInDays;

    private int totalDays;
    private int completedDays;
    private int progressPercent;
    private LocalDate startDate;
    private LocalDate endDate;

}

