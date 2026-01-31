package com.softaura.com.softaura.intern.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternDashboardResponse {

    private Long internId;
    private String fullName;

    private boolean trialActive;
    private String paymentStatus;

    private long totalTasks;
    private long submittedTasks;
    private long reviewedTasks;


    // spring info

    // Sprint info
    private Long sprintId;
    private String sprintName;
    private String sprintState;   // ACTIVE / WARNING / LOCKED
    private Integer lockInDays;

    // UI helpers
    private int pendingTasks;
    private int blockedTasks;
    private int overallProgress; // %
    private String todaysFocus;


}
