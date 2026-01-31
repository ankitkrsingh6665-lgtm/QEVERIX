package com.softaura.com.softaura.assistant.service;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
public class AssistantChatServiceImpl implements AssistantChatService {

    private final WebClient openAiWebClient;

    public AssistantChatServiceImpl(WebClient openAiWebClient) {
        this.openAiWebClient = openAiWebClient;
    }

    @Override
    public String chat(String message, String sessionId) {

        String systemPrompt = """
        You are SoftAura Assistant.
        Your job is to help users with:
        - Trainings
        - Internships
        - Jobs
        - Products of SoftAura

        Keep answers short, polite and business focused.
        If question is irrelevant, gently redirect to SoftAura services.
        """;

        Map<String, Object> payload = Map.of(
                "model", "gpt-3.5-turbo",
                "messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", message)
                )
        );

        return openAiWebClient.post()
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(Map.class)
                .map(response -> {
                    var choices = (List<Map<String, Object>>) response.get("choices");
                    var msg = (Map<String, Object>) choices.get(0).get("message");
                    return msg.get("content").toString();
                })
                .block();
    }
}
