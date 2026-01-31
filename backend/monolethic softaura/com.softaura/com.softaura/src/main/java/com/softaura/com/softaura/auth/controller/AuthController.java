package com.softaura.com.softaura.auth.controller;

import com.softaura.com.softaura.auth.dto.LoginRequest;
import com.softaura.com.softaura.auth.dto.SignupRequest;
import com.softaura.com.softaura.auth.service.AuthService;
import com.softaura.com.softaura.config.ApiEndpoints;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping(ApiEndpoints.Auth.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    @PostMapping(ApiEndpoints.Auth.SIGNUP)
    public String signup(@RequestBody SignupRequest request) {

        log.debug("Signup API hit for email={}", request.getEmail());

        authService.signupIntern(request);

        return "Intern signup successful";
    }


    @PostMapping(ApiEndpoints.Auth.LOGIN)
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        String message = String.valueOf(authService.login(request));
        return ResponseEntity.ok(authService.login(request));
    }

    // for current user


    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {

        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        return ResponseEntity.ok(
                authService.getCurrentUser(authentication.getName())
        );
    }

}