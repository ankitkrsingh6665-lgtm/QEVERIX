package com.softaura.com.softaura.progress.service;

import com.softaura.com.softaura.progress.dto.InternProgressResponse;
import org.springframework.security.core.Authentication;

public interface InternProgressService {

    InternProgressResponse getProgress(Authentication authentication);
}
