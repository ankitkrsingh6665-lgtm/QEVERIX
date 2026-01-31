package com.softaura.com.softaura.intern.service;

import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.intern.dto.InternDashboardStatsResponse;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.service.SprintService;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.InternTaskRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class InternDashboardServiceImpl implements InternDashboardService {

    private final InternTaskRepository internTaskRepository;
    private final SprintService sprintService;

    @Override
    public InternDashboardStatsResponse getDashboardStats(Authentication authentication) {

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        Long internId = principal.getUserId();
//
        long totalTasks = internTaskRepository.countByInternId(internId);
//        long submittedTasks = internTaskRepository.countByInternIdAndStatus(
//                internId, TaskStatus.SUBMITTED);

        long submittedTasks =
                internTaskRepository.countByInternIdAndStatus(
                        internId, TaskStatus.SUBMITTED)
                        + internTaskRepository.countByInternIdAndStatus(
                        internId, TaskStatus.REVIEWED);



        long reviewedTasks = internTaskRepository.countByInternIdAndStatus(
                internId, TaskStatus.REVIEWED);

        int overallProgress = calculateProgress(
                totalTasks, submittedTasks, reviewedTasks);


        // 🔹 Current Sprint (ENTITY + DTO)
        Sprint sprint = sprintService.getCurrentSprintEntity();
        SprintResponse sprintResponse = sprintService.getCurrentSprint();


        // 🔹 Pending tasks (ASSIGNED but not submitted)
        int pendingTasks = (int) internTaskRepository
                .findByInternIdAndSprint(internId, sprint)
                .stream()
                .filter(t -> t.getStatus() == TaskStatus.ASSIGNED)
                .count();

        // 🔹 Blocked tasks (sprint locked ⇒ all pending blocked)
        int blockedTasks =
                "LOCKED".equalsIgnoreCase(sprintResponse.getState())
                        ? pendingTasks
                        : 0;

        // 🔹 Today’s focus message
        String todaysFocus;

        if (blockedTasks > 0) {
            todaysFocus = "Sprint is locked. Await mentor/admin action.";
        } else if (pendingTasks > 0) {
            todaysFocus = "Complete pending sprint tasks";
        } else {
            todaysFocus = "Review mentor feedback";
        }

        log.info(
                "Intern Dashboard Stats | internId={} | total={} | submitted={} | reviewed={} | progress={}%",
                internId, totalTasks, submittedTasks, reviewedTasks, overallProgress
        );

        return InternDashboardStatsResponse.builder()
                .totalTasks(totalTasks)
                .submittedTasks(submittedTasks)
                .reviewedTasks(reviewedTasks)
                .overallProgress(overallProgress)
                .sprintId(sprintResponse.getId())
                .sprintName(sprintResponse.getName())
                .sprintState(sprintResponse.getState())
                .lockInDays(sprintResponse.getLockInDays())
                .pendingTasks(pendingTasks)
                .blockedTasks(blockedTasks)
                .todaysFocus(todaysFocus)
                .build();
    }

    /**
     * Hybrid progress calculation:
     * - If no tasks → 0%
     * - If reviewed tasks exist → reviewed based progress
     * - Else → submitted based progress
     */
    private int calculateProgress(long total, long submitted, long reviewed) {
        if (total == 0) {
            return 0;
        }
        if (reviewed > 0) {
            return (int) ((reviewed * 100) / total);
        }
        return (int) ((submitted * 100) / total);
    }
}
