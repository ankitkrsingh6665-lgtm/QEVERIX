package com.softaura.com.softaura.progress.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.progress.dto.InternProgressResponse;
import com.softaura.com.softaura.progress.service.InternProgressService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
@Slf4j
@RestController
@RequestMapping(ApiEndpoints.Intern.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")

public class InternProgressController {

    private final InternProgressService internProgressService;

    @GetMapping(ApiEndpoints.Intern.PROGRESS)
    public ResponseEntity<InternProgressResponse> getProgress(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                internProgressService.getProgress(authentication)
        );
    }
}
