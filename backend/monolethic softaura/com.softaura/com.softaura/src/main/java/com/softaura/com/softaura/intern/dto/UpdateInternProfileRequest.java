package com.softaura.com.softaura.intern.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateInternProfileRequest {
    private String domain;
    private String skills;
    private String university;
    private String location;
}
