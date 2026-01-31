package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.intern.entity.InternTask;
import com.softaura.com.softaura.intern.repository.InternTaskRepository;
import com.softaura.com.softaura.task.dto.InternTaskDTO;
import com.softaura.com.softaura.task.entity.TaskSubmission;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.TaskSubmissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class InternTaskServiceImpl implements InternTaskService {

    private final InternTaskRepository internTaskRepository;
    private final TaskSubmissionRepository submissionRepository;

    // ================= GET MY TASKS (DASHBOARD) =================

    @Override
    public List<InternTaskDTO> getMyTasks(Authentication authentication) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        log.info("Fetching assigned tasks for internId={}", internId);

        return internTaskRepository.findByInternId(internId)
                .stream()
                .map(it -> new InternTaskDTO(
                        it.getId(),
                        it.getTask().getId(),
                        it.getTask().getTitle(),
                        it.getTask().getDescription(),
                        it.getTask().getDeadline(),
                        it.getStatus()
                ))
                .toList();
    }

    // ================= SUBMIT TASK =================

    @Override
    public TaskSubmission submitTask(
            Long taskId,
            String submissionLink,
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        // ✅ STEP-1: check task is assigned to this intern
        InternTask internTask = internTaskRepository
                .findByInternIdAndTask_Id(internId, taskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not assigned to this intern"));

        // ✅ STEP-2: prevent duplicate submission
        submissionRepository
                .findByInternIdAndTask_Id(internId, taskId)
                .ifPresent(existing -> {
                    throw new RuntimeException("Task already submitted");
                });

        // ✅ STEP-3: create submission
        TaskSubmission submission = TaskSubmission.builder()
                .internId(internId)
                .task(internTask.getTask())
                .submissionUrl(submissionLink)
                .status(TaskStatus.SUBMITTED)
                .submittedAt(LocalDateTime.now())
                .build();

        // ✅ STEP-4: update assignment status
        internTask.setStatus(TaskStatus.SUBMITTED);
        internTaskRepository.save(internTask);

        log.info("Task submitted: taskId={}, internId={}",
                taskId, internId);

        return submissionRepository.save(submission);
    }
}
