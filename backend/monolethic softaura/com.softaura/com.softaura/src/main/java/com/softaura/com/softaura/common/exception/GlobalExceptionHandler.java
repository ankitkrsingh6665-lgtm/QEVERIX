package com.softaura.com.softaura.common.exception;

import com.softaura.com.softaura.config.ApiEndpoints;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    // ===============================
    // 404 - RESOURCE NOT FOUND
    // ===============================
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleResourceNotFound(
            ResourceNotFoundException ex
    ) {
        log.warn("Resource not found: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(buildResponse(
                        "RESOURCE_NOT_FOUND",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 400 - VALIDATION ERROR
    // ===============================
    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(
            ValidationException ex
    ) {
        log.warn("Validation failed: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(buildResponse(
                        "VALIDATION_ERROR",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 409 - INVALID TASK STATE
    // ===============================
    @ExceptionHandler(InvalidTaskStateException.class)
    public ResponseEntity<Map<String, Object>> handleInvalidTaskState(
            InvalidTaskStateException ex
    ) {
        log.warn("Invalid task state: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(buildResponse(
                        "INVALID_TASK_STATE",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 400 - TASK ALREADY SUBMITTED
    // ===============================
    @ExceptionHandler(TaskAlreadySubmittedException.class)
    public ResponseEntity<Map<String, Object>> handleTaskAlreadySubmitted(
            TaskAlreadySubmittedException ex
    ) {
        log.warn("Task already submitted: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(buildResponse(
                        "TASK_ALREADY_SUBMITTED",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 403 - TRIAL EXPIRED
    // ===============================
    @ExceptionHandler(TrialExpiredException.class)
    public ResponseEntity<Map<String, Object>> handleTrialExpired(
            TrialExpiredException ex
    ) {
        log.warn("Trial expired: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(buildResponse(
                        "TRIAL_EXPIRED",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 400 - ILLEGAL ARGUMENT
    // ===============================
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> handleIllegalArgument(
            IllegalArgumentException ex
    ) {
        log.warn("Illegal argument: {}", ex.getMessage());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(buildResponse(
                        "BAD_REQUEST",
                        ex.getMessage()
                ));
    }

    // ===============================
    // 500 - GENERIC FALLBACK
    // ===============================
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneric(
            Exception ex
    ) {
        log.error("Unhandled exception", ex);

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(buildResponse(
                        "INTERNAL_SERVER_ERROR",
                        "Something went wrong. Please try again."
                ));
    }

    // ===============================
    // COMMON RESPONSE BUILDER
    // ===============================
    private Map<String, Object> buildResponse(
            String error,
            String message
    ) {
        return Map.of(
                "success", false,
                "error", error,
                "message", message,
                "timestamp", LocalDateTime.now()
        );
    }


    //==============================================
    //   NO ACTIVE SPRINT
    //============================================

    @ExceptionHandler(NoActiveSprint.class)
    public ResponseEntity<ApiErrorResponse> handledNoActiveSprint (
            NoActiveSprint ex,
            HttpServletRequest request
    )  {


        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiErrorResponse.builder().
                message(ex.getMessage()).errorCode("NO_ACTIVE_SPRINT").path(request.getRequestURI()).build());


    }

        // ============================================
        // SPRING LOCKED EXCEPTION
      //==============================================

    @ExceptionHandler(SpringLockedException.class)
    public ResponseEntity<ApiErrorResponse> handledSpringLocked (SpringLockedException ex , HttpServletRequest request){
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiErrorResponse.builder().
                message(ex.getMessage()).errorCode("Active Sprint is Locked").path(request.getRequestURI()).build());
    }


    @ExceptionHandler(SprintNotFound.class)
    public  ResponseEntity<ApiErrorResponse> sprintLocked (
            SprintNotFound ex ,
            HttpServletRequest request) {

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiErrorResponse.builder().
                message(ex.getMessage()).errorCode("Sprint not found").path(request.getRequestURI()).build());
    }

}
