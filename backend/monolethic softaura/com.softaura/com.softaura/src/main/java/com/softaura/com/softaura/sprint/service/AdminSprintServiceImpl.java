package com.softaura.com.softaura.sprint.service;

import com.softaura.com.softaura.common.exception.SprintNotFound;
import com.softaura.com.softaura.sprint.dto.AdminSprintListResponse;
import com.softaura.com.softaura.sprint.dto.CreateSpringRequest;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.repository.SprintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
@PreAuthorize("hasRole('ADMIN')")
@Service
@RequiredArgsConstructor
public class AdminSprintServiceImpl implements SprintAdminService {

    private final SprintRepository sprintRepository;

    /**
     * ✅ Create Sprint (ENTITY only)
     */
    @Override
    public Sprint createSprint(CreateSpringRequest request) {

        if (request.getStartDate().isAfter(request.getEndDate())) {
            throw new IllegalArgumentException(
                    "Sprint start date cannot be after end date"
            );
        }

        boolean exists = sprintRepository.existsByDateOverlap(
                request.getStartDate(),
                request.getEndDate()
        );

        if (exists) {
            throw new IllegalStateException(
                    "Another sprint already exists in this date range"
            );
        }

        Sprint sprint = Sprint.builder()
                .name(request.getName())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .lockAt(request.getLockAt())
                .build();

        return sprintRepository.save(sprint); // ✅ ENTITY
    }


    /**
     * ✅ List all sprints (Admin view)
     */
    @Override
    public List<AdminSprintListResponse> getAllSprints() {

        return sprintRepository
                .findAllByOrderByStartDateDesc()
                .stream()
                .map(sprint -> AdminSprintListResponse.builder()
                        .id(sprint.getId())
                        .name(sprint.getName())
                        .startDate(sprint.getStartDate())
                        .endDate(sprint.getEndDate())
                        .lockAt(sprint.getLockAt())
                        .createdAt(sprint.getCreatedAt())
                        .build()
                )
                .toList();
    }

    /**
     * ✅ Force lock sprint (ENTITY only)
     */
    @Override
    public Sprint forceSprintLock(Long sprintId) {

        Sprint sprint = sprintRepository.findById(sprintId)
                .orElseThrow(() ->
                        new SprintNotFound("Sprint not found")
                );
        // Already locked
        if (sprint.getLockAt() != null &&
                LocalDateTime.now().isAfter(sprint.getLockAt())) {
            return sprint; // ✅ ENTITY
        }
        // Force lock
        sprint.setLockAt(LocalDateTime.now());
        return sprintRepository.save(sprint); // ✅ ENTITY
    }
}
