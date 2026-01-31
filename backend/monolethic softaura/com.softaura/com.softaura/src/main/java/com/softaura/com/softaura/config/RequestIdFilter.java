package com.softaura.com.softaura.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.MDC;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.UUID;

@Slf4j
@Component
public class RequestIdFilter implements Filter {

    public static final String REQUEST_ID = "X-Request-Id";

    @Override
    public void doFilter(
            ServletRequest request,
            ServletResponse response,
            FilterChain chain
    ) throws IOException, ServletException {

        try {
            String requestId = UUID.randomUUID().toString().substring(0, 8);
            MDC.put("requestId", requestId);

            HttpServletRequest req = (HttpServletRequest) request;
            HttpServletResponse res = (HttpServletResponse) response;

            // 🔥 send requestId to client
            res.setHeader(REQUEST_ID, requestId);

            log.info("Request started: {} {}", req.getMethod(), req.getRequestURI());

            chain.doFilter(request, response);

        } finally {
            MDC.clear();
        }
    }
}
