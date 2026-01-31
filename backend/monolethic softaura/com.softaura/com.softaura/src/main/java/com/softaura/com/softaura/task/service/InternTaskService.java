package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.task.dto.InternTaskDTO;
import com.softaura.com.softaura.task.entity.TaskSubmission;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface InternTaskService {

    // Intern dashboard
    List<InternTaskDTO> getMyTasks(Authentication authentication);

    // Submit task
    TaskSubmission submitTask(
            Long taskId,
            String submissionLink,
            Authentication authentication
    );
}
