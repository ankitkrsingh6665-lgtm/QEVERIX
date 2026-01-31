package com.softaura.com.softaura.sprint.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.sprint.dto.AdminSprintListResponse;
import com.softaura.com.softaura.sprint.dto.CreateSpringRequest;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.service.SprintAdminService;
import com.softaura.com.softaura.sprint.service.SprintService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@PreAuthorize("hasRole('ADMIN')")
@RestController
@RequiredArgsConstructor
@RequestMapping(ApiEndpoints.Admin.BASE)
@CrossOrigin("*")
public class AdminSprintController {

    private final SprintAdminService sprintAdminService;
    private final SprintService sprintService;

    /**
     * ✅ Create new Sprint (Admin only)
     */
    @PostMapping(ApiEndpoints.Admin.ADMIN_SPRINT)
    public ResponseEntity<SprintResponse> createSprint(
            @RequestBody CreateSpringRequest request
    ) {

        Sprint sprint =
                sprintAdminService.createSprint(request); // ENTITY

        SprintResponse response =
                sprintService.buildSprintResponse(sprint); // DTO

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    /**
     * ✅ Get all sprints (Admin list view)
     */
    @GetMapping(ApiEndpoints.Admin.SPRINTS)
    public ResponseEntity<List<AdminSprintListResponse>> getAllSprints() {
        return ResponseEntity.ok(
                sprintAdminService.getAllSprints()
        );
    }

    /**
     * ✅ Force lock a sprint (Admin only)
     */
    @PostMapping("/sprints/{id}/lock")
    public ResponseEntity<SprintResponse> forceLockSprint(
            @PathVariable("id") Long sprintId
    ) {

        log.warn("ADMIN force locking sprint id={}", sprintId);

        // 🔒 ENTITY from service
        Sprint lockedSprint =
                sprintAdminService.forceSprintLock(sprintId);

        // 🔄 ENTITY → DTO
        SprintResponse response =
                sprintService.buildSprintResponse(lockedSprint);

        return ResponseEntity.ok(response);
    }
}
