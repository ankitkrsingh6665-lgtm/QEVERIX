package com.softaura.com.softaura.task.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SubmitTaskRequest {

    @NotNull(message = "internTaskId is required")
    private Long internTaskId;   // ✅ CAPITAL D (Id)

    @NotBlank(message = "submissionUrl is required")
    private String submissionUrl;
}
