package com.softaura.com.softaura.admin.dto;

import lombok.Data;

@Data
public class AssignTaskRequest {

    private Long taskId;     // 🔥 MOST IMPORTANT (ADD THIS)
    private Long internId;
    private Integer maxMarks;
}
