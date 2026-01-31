package com.softaura.com.softaura.progress.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternProgressResponse {

    // 🔹 Overall snapshot
    private int overallProgress;       // %
    private int attendancePercent;     // %
    private int performanceScore;      // %

    // 🔹 Status
    private String status;             // ON_TRACK / WARNING / AT_RISK

    // 🔹 Certificate
    private boolean certificateEligible;
}
