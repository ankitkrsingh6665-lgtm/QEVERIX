package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.task.entity.InternTask;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface InternTaskService {

    // Intern dashboard
    List<InternTask> getMyTasks(Authentication authentication);

    // Submit task
    InternTask submitTask(
            Long taskId,
            String submissionLink,
            Authentication authentication
    );

    List<InternTask>  getMyCurrentSprintTask (Authentication auth);
}
