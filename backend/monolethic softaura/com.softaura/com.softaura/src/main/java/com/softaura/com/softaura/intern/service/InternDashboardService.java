package com.softaura.com.softaura.intern.service;

import com.softaura.com.softaura.intern.dto.InternDashboardStatsResponse;
import org.springframework.security.core.Authentication;

public interface InternDashboardService {

    InternDashboardStatsResponse getDashboardStats(Authentication authentication);
}
