package com.softaura.com.softaura.assistant.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
@Data
public class AssistantChatRequest {
    @NotBlank
    private String message;
    private String sessionId;
}
