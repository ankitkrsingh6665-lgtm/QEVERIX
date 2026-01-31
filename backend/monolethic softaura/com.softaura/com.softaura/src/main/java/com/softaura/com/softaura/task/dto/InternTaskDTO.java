package com.softaura.com.softaura.task.dto;

import com.softaura.com.softaura.task.enums.TaskStatus;

import java.time.LocalDateTime;

public record InternTaskDTO(
        Long internTaskId,
        Long taskId,
        String title,
        String description,
        LocalDateTime deadline,
        TaskStatus status
) {}
