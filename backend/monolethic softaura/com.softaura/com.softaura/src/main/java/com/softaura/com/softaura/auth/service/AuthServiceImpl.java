package com.softaura.com.softaura.auth.service;

import com.softaura.com.softaura.auth.dto.LoginRequest;
import com.softaura.com.softaura.auth.dto.LoginResponse;
import com.softaura.com.softaura.auth.dto.SignupRequest;
import com.softaura.com.softaura.auth.dto.UserProfileResponse;
import com.softaura.com.softaura.common.exception.AuthenticationException;
import com.softaura.com.softaura.config.security.JwtService;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.intern.repository.InternProfileRepository;
import com.softaura.com.softaura.user.Role;
import com.softaura.com.softaura.user.User;
import com.softaura.com.softaura.user.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final InternProfileRepository internProfileRepository;
    private final JwtService jwtService;

    // ---------------- SIGNUP ----------------
    @Override
    public void signupIntern(SignupRequest request) {

        log.info("Signup request received for email={}", request.getEmail());

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .mobile(request.getMobile())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.INTERN)
                .domain(request.getDomain())
                .skills(request.getSkills())
                .build();

        userRepository.save(user);

        InternProfile profile = InternProfile.builder()
                .internId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .domain(request.getDomain())
                .skills(request.getSkills())
                .build();

        internProfileRepository.save(profile);

        log.info("Intern signup successful for email={}", request.getEmail());
    }

    // ---------------- LOGIN ----------------
    @Override
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AuthenticationException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new AuthenticationException("Invalid email or password");
        }

        String token = jwtService.generateToken(
                user.getId(),
                user.getEmail(),
                user.getRole().name()
        );

        return new LoginResponse(
                token,
                user.getId(),
                user.getRole().name()
        );
    }

    // ---------------- GET CURRENT USER ----------------
    @Override
    public UserProfileResponse getCurrentUser(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new UserProfileResponse(
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().name(),
                user.getMobile(),
                user.getSkills()
        );
    }
}
