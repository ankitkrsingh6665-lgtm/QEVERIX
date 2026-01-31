package com.softaura.com.softaura.assistant.controller;

import com.softaura.com.softaura.assistant.dto.AssistantChatRequest;
import com.softaura.com.softaura.assistant.dto.AssistantChatResponse;
import com.softaura.com.softaura.assistant.service.AssistantChatService;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/assistant/chat")
@CrossOrigin(origins = "*")
public class AssistantChatController {

    private final AssistantChatService chatService;

    public AssistantChatController(AssistantChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public AssistantChatResponse chat(
            @Validated @RequestBody AssistantChatRequest request) {

        String reply = chatService.chat(
                request.getMessage(),
                request.getSessionId()
        );

        return new AssistantChatResponse(reply);
    }
}
