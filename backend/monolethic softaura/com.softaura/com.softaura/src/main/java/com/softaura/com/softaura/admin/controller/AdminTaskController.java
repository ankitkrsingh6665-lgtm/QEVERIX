package com.softaura.com.softaura.admin.controller;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.admin.service.AdminTaskService;
import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.intern.entity.InternTask;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiEndpoints.Admin.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class AdminTaskController {

    private final AdminTaskService adminTaskService;

    @PostMapping(ApiEndpoints.Admin.ADMIN_TASK)
    public InternTask assignTask(
            @RequestBody AssignTaskRequest request
    ) {
        return adminTaskService.assignTask(request);
    }
}
