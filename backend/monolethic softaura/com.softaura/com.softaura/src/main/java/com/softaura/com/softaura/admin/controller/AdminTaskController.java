package com.softaura.com.softaura.admin.controller;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.admin.dto.ReviewTaskRequest;
import com.softaura.com.softaura.admin.service.AdminTaskService;
import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.task.entity.InternTask;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiEndpoints.Admin.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class AdminTaskController {

    private final AdminTaskService adminTaskService;

    @PostMapping(ApiEndpoints.Admin.ADMIN_TASK)
    public ResponseEntity<InternTask> assignTask(
            @RequestBody AssignTaskRequest request
    ) {
        InternTask task = adminTaskService.assignTask(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }

    @PutMapping(ApiEndpoints.Admin.REVIEW_TASK + "/{internTaskId}")
    public ResponseEntity<InternTask> reviewTask(
            @PathVariable("internTaskId") Long internTaskId,
            @RequestBody ReviewTaskRequest request
    ) {
        InternTask reviewedTask = adminTaskService.reviewTask(internTaskId, request);
        return ResponseEntity.ok(reviewedTask);
    }
// get all review task


    @GetMapping(ApiEndpoints.Admin.ADMIN_TASK + "/{internTaskId}")
    public ResponseEntity<InternTask> getTaskById(
            @PathVariable Long internTaskId
    ) {
        InternTask task = adminTaskService.getTaskById(internTaskId);
        return ResponseEntity.ok(task);
    }



    @GetMapping(ApiEndpoints.Admin.ADMIN_TASK)
    public ResponseEntity<List<InternTask>> getAllAssignedTasks() {
        List<InternTask> tasks = adminTaskService.getAllTasks();
        return ResponseEntity.ok(tasks);
    }

}
