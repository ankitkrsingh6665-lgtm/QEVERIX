package com.softaura.com.softaura.sprint.service;

import com.softaura.com.softaura.common.exception.NoActiveSprint;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.repository.SprintRepository;
import com.softaura.com.softaura.task.entity.InternTask;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import javax.swing.*;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class SprintService {

    private final SprintRepository sprintRepository;

    //private final SprintService sprintService;

    public SprintService(SprintRepository sprintRepository) {
        this.sprintRepository = sprintRepository;
    }

    public SprintResponse getCurrentSprint() {


        Sprint sprint = sprintRepository
                .findCurrentSprint(LocalDate.now())
                .orElseThrow(() -> new NoActiveSprint("No active sprint"));

        long lockInDays;
        String state;

        if (sprint.getLockAt() == null) {
            lockInDays = Long.MAX_VALUE;
            state = "ACTIVE";
        } else {
            lockInDays = Duration.between(
                    LocalDateTime.now(),
                    sprint.getLockAt()
            ).toDays();

            if (lockInDays < 0) state = "LOCKED";
            else if (lockInDays == 0) state = "CRITICAL";
            else if (lockInDays <= 3) state = "WARNING";
            else state = "ACTIVE";
        }

        long totalDays = ChronoUnit.DAYS.between(
                sprint.getStartDate(),
                sprint.getEndDate()
        );

        long completedDays = ChronoUnit.DAYS.between(
                sprint.getStartDate(),
                LocalDate.now()
        );

        if (completedDays < 0) completedDays = 0;
        if (completedDays > totalDays) completedDays = totalDays;

        int progress = totalDays > 0
                ? (int) ((completedDays * 100) / totalDays)
                : 0;

        return SprintResponse.builder()
                .id(sprint.getId())
                .name(sprint.getName())
                .state(state)
                .lockInDays(
                        sprint.getLockAt() == null ? null : (int) lockInDays
                )
                .totalDays((int) totalDays)
                .completedDays((int) completedDays)
                .progressPercent(progress)
                .build();
    }

    public Sprint getCurrentSprintEntity() {

        return sprintRepository
                .findCurrentSprint(LocalDate.now())
                .orElseThrow(() ->
                        new NoActiveSprint("No active sprint"));
    }

    public boolean isSprintLocked(Sprint sprint) {

        if (sprint.getLockAt() == null) {
            return false; // no lock defined
        }

        return LocalDateTime.now().isAfter(sprint.getLockAt());
    }

    public boolean isSubmissionBlockedForIntern(
            Sprint sprint,
            String role
    ) {

        if (sprint.getLockAt() == null) {
            return false;
        }

        // Intern ke liye lock strict hai
        if ("INTERN".equalsIgnoreCase(role)) {
            return LocalDateTime.now().isAfter(sprint.getLockAt());
        }

        // Admin / Mentor ke liye submission block nahi
        return false;
    }


    public SprintResponse toSprintResponse(Sprint sprint) {

        String state;
        Integer lockInDays = null;

        if (sprint.getLockAt() == null) {
            state = "ACTIVE";
        } else {
            long days =
                    Duration.between(LocalDateTime.now(), sprint.getLockAt())
                            .toDays();

            lockInDays = (int) days;

            if (days < 0) state = "LOCKED";
            else if (days == 0) state = "CRITICAL";
            else if (days <= 3) state = "WARNING";
            else state = "ACTIVE";
        }

        return SprintResponse.builder()
                .id(sprint.getId())
                .name(sprint.getName())
                .startDate(sprint.getStartDate())
                .endDate(sprint.getEndDate())
                .state(state)
                .lockInDays(lockInDays)
                .build();
    }

    public SprintResponse buildSprintResponse(Sprint sprint) {

        String state;
        Integer lockInDays = null;

        if (sprint.getLockAt() == null) {
            state = "ACTIVE";
        } else if (LocalDateTime.now().isAfter(sprint.getLockAt())) {
            state = "LOCKED";
        } else {
            long days = Duration.between(
                    LocalDateTime.now(),
                    sprint.getLockAt()
            ).toDays();

            lockInDays = (int) days;

            if (days == 0) state = "CRITICAL";
            else if (days <= 3) state = "WARNING";
            else state = "ACTIVE";
        }

        return SprintResponse.builder()
                .id(sprint.getId())
                .name(sprint.getName())
                .state(state)
                .lockInDays(lockInDays)
                .startDate(sprint.getStartDate())
                .endDate(sprint.getEndDate())
                .build();
    }
}