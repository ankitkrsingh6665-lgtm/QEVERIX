package com.softaura.com.softaura.assistant.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/Api")
public class AssistantHealthController {

    @GetMapping("/health/check")
    public  String health (){
        return "Qeverix Assistance Module Up!";
    }
}
