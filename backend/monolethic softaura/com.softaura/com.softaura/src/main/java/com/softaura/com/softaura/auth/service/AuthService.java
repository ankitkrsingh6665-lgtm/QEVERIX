package com.softaura.com.softaura.auth.service;

import com.softaura.com.softaura.auth.dto.LoginRequest;
import com.softaura.com.softaura.auth.dto.LoginResponse;
import com.softaura.com.softaura.auth.dto.SignupRequest;
import com.softaura.com.softaura.auth.dto.UserProfileResponse;

public interface AuthService {

    void signupIntern(SignupRequest request);

    LoginResponse login(LoginRequest request);

    // for get current user
    UserProfileResponse getCurrentUser(String email);

}
