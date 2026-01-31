package com.softaura.com.softaura.task.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.task.dto.SubmitTaskRequest;
import com.softaura.com.softaura.task.entity.InternTask;
import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.service.InternTaskService;
import com.softaura.com.softaura.task.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(ApiEndpoints.Task.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class InternTaskController {

    private final InternTaskService internTaskService;
    private final TaskService taskService;

    // 🔹 GET MY TASKS (INTERN)
    @GetMapping(ApiEndpoints.Task.MY)
    public ResponseEntity<List<InternTask>> getMyTasks(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                internTaskService.getMyTasks(authentication)
        );
    }

//    // 🔹 SUBMIT TASK (INTERN)
//        @PostMapping(ApiEndpoints.Task.SUBMIT)
//        public ResponseEntity<InternTask> submitTask(
//                @RequestBody Map<String, String> body,
//                Authentication authentication
//        ) {
//            Long internTaskId = Long.valueOf(body.get("internTaskId"));
//            String submissionUrl = body.get("submissionUrl");
//
//            return ResponseEntity.ok(
//                    internTaskService.submitTask(
//                            internTaskId,
//                            submissionUrl,
//                            authentication
//                    )
//            );
//        }

    @PostMapping(ApiEndpoints.Task.SUBMIT)
    public ResponseEntity<InternTask> submitTask(
            @Valid @RequestBody SubmitTaskRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                internTaskService.submitTask(
                        request.getInternTaskId(),
                        request.getSubmissionUrl(),
                        authentication
                )
        );
    }
    // 🔹 CREATE TASK (ADMIN)
    @PostMapping(ApiEndpoints.Admin.CREATE_TASK)
    public ResponseEntity<Task> createTask(
            @RequestBody Task task
    ) {
        return ResponseEntity.ok(
                taskService.createTask(task)
        );
    }

    @GetMapping(ApiEndpoints.Task.CURRENT_SPRINT)
    public ResponseEntity<List<InternTask>> getMyCurrentSprintTask(Authentication authentication){
        return ResponseEntity.ok(
                internTaskService.getMyCurrentSprintTask(authentication)
        );
    }
}
