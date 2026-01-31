package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.common.exception.SpringLockedException;
import com.softaura.com.softaura.common.exception.TaskAlreadySubmittedException;
import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.service.SprintService;
import com.softaura.com.softaura.task.entity.InternTask;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.InternTaskRepository;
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
    private final SprintService sprintService;

    // ✅ Get logged-in intern tasks
    @Override
    public List<InternTask> getMyTasks(Authentication authentication) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        log.info("Fetching assigned tasks for internId={}", internId);

        return internTaskRepository.findByInternId(internId);
    }

    // ✅ Submit task
    @Override
    public InternTask submitTask(
            Long internTaskId,
            String submissionLink,
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();




        Long internId = principal.getUserId();

        InternTask task = internTaskRepository
                //   .findByIdAndInternId(internTaskId, internId)
                .findById(internTaskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not found for intern"));

// 🔐 Authorization check (RIGHT PLACE)
        if (!task.getInternId().equals(internId)) {
            throw new RuntimeException("You are not allowed to submit this task");
        }

//        // 🔒 Sprint lock enforcement (✅ RIGHT PLACE)
//        Sprint sprint = task.getSprint();
//
//        if (sprint != null && sprintService.isSprintLocked(sprint)) {
//            throw new SpringLockedException(
//                    "Sprint is locked. Task submission is no longer allowed."
//            );
//        }

        // 🔒 Role-based sprint lock enforcement (INTERN strict)
        Sprint sprint = task.getSprint();
        String role = String.valueOf(principal.getRole()); // INTERN / ADMIN / MENTOR

        if (sprint != null
                && sprintService.isSubmissionBlockedForIntern(sprint, role)) {
            throw new SpringLockedException(
                    "Sprint is locked. Task submission is no longer allowed."
            );
        }


        if (task.getStatus() == TaskStatus.SUBMITTED) {
            throw new TaskAlreadySubmittedException("Task already submitted");
        }

        task.setSubmissionLink(submissionLink);
        task.setStatus(TaskStatus.SUBMITTED);
        task.setSubmittedAt(LocalDateTime.now());

        log.info("Task submitted successfully. taskId={}, internId={}",
                internTaskId, internId);

//        // 🔒 Sprint lock enforcement
//        Sprint sprint = task.getSprint();
//
//        if (sprint != null && sprintService.isSpringLocked(sprint)) {
//            throw new IllegalStateException(
//                    "Sprint is locked. Task submission is no longer allowed."
//            );
//        }

        return internTaskRepository.save(task);
    }

    @Override
    public List<InternTask> getMyCurrentSprintTask(Authentication authentication) {

        // 🔐 Get logged-in intern
        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        // 🔹 Current sprint ENTITY (not DTO)
        Sprint currentSprint =
                sprintService.getCurrentSprintEntity();

        log.info(
                "Fetching current sprint tasks for internId={}, sprintId={}",
                internId,
                currentSprint.getId()
        );

        // 🔹 Intern + Sprint based tasks (LIST)
        return internTaskRepository
                .findByInternIdAndSprint(internId, currentSprint);
    }

}
