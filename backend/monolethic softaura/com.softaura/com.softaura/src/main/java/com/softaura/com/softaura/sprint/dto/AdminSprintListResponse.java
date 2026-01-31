package com.softaura.com.softaura.sprint.dto;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminSprintListResponse {

    private Long id;
    private String name;

    private LocalDate startDate;
    private LocalDate endDate;

    private LocalDateTime lockAt;
    private LocalDateTime createdAt;
}
