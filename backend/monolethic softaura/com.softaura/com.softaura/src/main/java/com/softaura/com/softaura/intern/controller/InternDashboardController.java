package com.softaura.com.softaura.intern.controller;

import com.softaura.com.softaura.config.ApiEndpoints;
import com.softaura.com.softaura.intern.dto.InternDashboardStatsResponse;
import com.softaura.com.softaura.intern.service.InternDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiEndpoints.Intern.BASE)
@RequiredArgsConstructor
@CrossOrigin("*")
public class InternDashboardController {

    private final InternDashboardService internDashboardService;

    // ---------------- DASHBOARD STATS ----------------

    @GetMapping(ApiEndpoints.Intern.DASHBOARD_STATS)
    public InternDashboardStatsResponse getDashboardStats(
            Authentication authentication
    ) {
        return internDashboardService.getDashboardStats(authentication);
    }
}
