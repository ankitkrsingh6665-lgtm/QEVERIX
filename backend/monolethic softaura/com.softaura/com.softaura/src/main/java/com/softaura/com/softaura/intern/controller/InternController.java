package com.softaura.com.softaura.intern.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.intern.dto.UpdateInternProfileRequest;
import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.intern.service.InternProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(ApiEndpoints.Intern.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class InternController {

    private final InternProfileService internProfileService;

    @GetMapping(ApiEndpoints.Intern.PROFILE)
    public InternProfile getProfile(Authentication authentication) {
        return internProfileService.getMyProfile(authentication);
    }

    @PutMapping(ApiEndpoints.Intern.PROFILE)
    public InternProfile updateProfile(
            @RequestBody UpdateInternProfileRequest request,
            Authentication authentication
    ) {
        return internProfileService.updateProfile(request, authentication);
    }


    @PostMapping(ApiEndpoints.Intern.RESUME)
    public String uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication
    ) {
        return internProfileService.uploadResume(file, authentication);
    }
}

