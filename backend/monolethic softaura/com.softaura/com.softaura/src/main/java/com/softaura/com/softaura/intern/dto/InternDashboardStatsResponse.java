package com.softaura.com.softaura.intern.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class InternDashboardStatsResponse {

    private long totalTasks;
    private long submittedTasks;
    private long reviewedTasks;
    private int overallProgress; // percentage


    // Sprint info
    private Long sprintId;
    private String sprintName;
    private String sprintState;
    private Integer lockInDays;

    // UI helpers
    private int pendingTasks;
    private int blockedTasks;
    private String todaysFocus;

}
