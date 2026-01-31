package com.softaura.com.softaura.task.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.task.dto.InternTaskDTO;
import com.softaura.com.softaura.task.entity.TaskSubmission;
import com.softaura.com.softaura.task.service.InternTaskService;
import lombok.RequiredArgsConstructor;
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

    // ================= GET MY TASKS (DASHBOARD) =================

    @GetMapping(ApiEndpoints.Task.MY)
    public List<InternTaskDTO> getMyTasks(
            Authentication authentication
    ) {
        return internTaskService.getMyTasks(authentication);
    }

    // ================= SUBMIT TASK =================

    @PostMapping(ApiEndpoints.Task.SUBMIT)
    public TaskSubmission submitTask(
            @RequestBody Map<String, String> body,
            Authentication authentication
    ) {
        Long taskId = Long.valueOf(body.get("taskId"));
        String submissionLink = body.get("submissionLink");

        return internTaskService.submitTask(
                taskId,
                submissionLink,
                authentication
        );
    }
}
