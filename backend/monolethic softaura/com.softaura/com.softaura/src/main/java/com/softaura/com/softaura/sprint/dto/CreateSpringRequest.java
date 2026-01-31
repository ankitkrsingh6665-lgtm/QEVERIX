package com.softaura.com.softaura.sprint.dto;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@RequiredArgsConstructor
public class CreateSpringRequest {

    private String name;

    private LocalDate startDate;
    private LocalDate endDate;

    // Spring lock date (optional)

    private LocalDateTime lockAt;


}
