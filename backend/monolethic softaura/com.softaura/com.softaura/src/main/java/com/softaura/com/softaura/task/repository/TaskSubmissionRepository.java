package com.softaura.com.softaura.task.repository;

import com.softaura.com.softaura.task.entity.TaskSubmission;
import com.softaura.com.softaura.task.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskSubmissionRepository
        extends JpaRepository<TaskSubmission, Long> {

    // Intern dashboard
    List<TaskSubmission> findByInternId(Long internId);

    // Intern specific task
    Optional<TaskSubmission> findByInternIdAndTask_Id(
            Long internId,
            Long taskId
    );

    // Admin review panel
    List<TaskSubmission> findByStatus(TaskStatus status);
}
