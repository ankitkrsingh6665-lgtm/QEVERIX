package com.softaura.com.softaura.intern.service;

import com.softaura.com.softaura.intern.dto.UpdateInternProfileRequest;
import com.softaura.com.softaura.intern.entity.InternProfile;
import org.springframework.security.core.Authentication;
import org.springframework.web.multipart.MultipartFile;

public interface InternProfileService {

    InternProfile getMyProfile(Authentication authentication);

    InternProfile updateProfile(
            UpdateInternProfileRequest request,
            Authentication authentication
    );

    String uploadResume(MultipartFile file, Authentication authentication);
}

