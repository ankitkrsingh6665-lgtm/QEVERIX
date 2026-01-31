package com.softaura.com.softaura.sprint.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.service.SprintService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiEndpoints.Sprint.BASE)
public class SprintController {

    private final SprintService sprintService;

    public SprintController(SprintService sprintService) {
        this.sprintService = sprintService;
    }

    @GetMapping(ApiEndpoints.Sprint.CURRENT_SPRINT)
    public ResponseEntity<SprintResponse> getCurrentSprint (Authentication authentication){
        SprintResponse response = sprintService.getCurrentSprint();
        return ResponseEntity.ok(response);
        }
    }
