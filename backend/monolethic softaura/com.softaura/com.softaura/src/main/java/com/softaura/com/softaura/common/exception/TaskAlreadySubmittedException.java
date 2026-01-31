package com.softaura.com.softaura.common.exception;

public class TaskAlreadySubmittedException extends RuntimeException {
    public TaskAlreadySubmittedException(String message) {
        super(message);
    }
}
