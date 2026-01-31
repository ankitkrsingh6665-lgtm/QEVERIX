package com.softaura.com.softaura.progress.service;

import com.softaura.com.softaura.config.security.UserPrincipal;
import com.softaura.com.softaura.progress.dto.InternProgressResponse;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.InternTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InternProgressServiceImpl
        implements InternProgressService {

    private final InternTaskRepository internTaskRepository;

    @Override
    public InternProgressResponse getProgress(
            Authentication authentication
    ) {

        UserPrincipal principal =
                (UserPrincipal) authentication.getPrincipal();

        Long internId = principal.getUserId();

        // 🔹 TASK PROGRESS
        long totalTasks =
                internTaskRepository.countByInternId(internId);

        long reviewedTasks =
                internTaskRepository.countByInternIdAndStatus(
                        internId, TaskStatus.REVIEWED);

        int taskProgress =
                totalTasks == 0
                        ? 0
                        : (int) ((reviewedTasks * 100) / totalTasks);

        // 🔹 ATTENDANCE (TEMP – future module)
        int attendancePercent = 95;

        // 🔹 PERFORMANCE (TEMP – future score aggregation)
        int performanceScore = 80;

        // 🔹 OVERALL (WEIGHTED)
        int overallProgress =
                (taskProgress * 50 +
                 attendancePercent * 25 +
                 performanceScore * 25) / 100;

        // 🔹 STATUS
        String status;
        if (overallProgress >= 75) {
            status = "ON_TRACK";
        } else if (overallProgress >= 60) {
            status = "WARNING";
        } else {
            status = "AT_RISK";
        }

        // 🔹 CERTIFICATE ELIGIBILITY
        boolean eligible =
                overallProgress >= 75 &&
                attendancePercent >= 80 &&
                performanceScore >= 70;

        return InternProgressResponse.builder()
                .overallProgress(overallProgress)
                .attendancePercent(attendancePercent)
                .performanceScore(performanceScore)
                .status(status)
                .certificateEligible(eligible)
                .build();
    }
}
