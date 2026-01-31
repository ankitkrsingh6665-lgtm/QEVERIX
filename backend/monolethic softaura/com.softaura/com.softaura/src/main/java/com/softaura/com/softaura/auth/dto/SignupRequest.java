package com.softaura.com.softaura.auth.dto;

import lombok.Data;

@Data
public class SignupRequest {

    private String fullName;
    private String email;
    private String mobile;
    private String password;

    private String domain;
    private String skills;
}
