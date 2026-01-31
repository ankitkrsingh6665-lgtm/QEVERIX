package com.softaura.com.softaura.common.exception;

import lombok.Builder;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
@Builder
public class ApiErrorResponse {
    private String message;
    private String errorCode;
    private String path;

}
