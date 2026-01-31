package com.softaura.com.softaura.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.MDC;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Slf4j
@Component
public class ApiTimingFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request,
                         ServletResponse response,
                         FilterChain chain)
            throws IOException, ServletException {

        long startTime = System.currentTimeMillis();

        try {
            chain.doFilter(request, response);
        } finally {

            long timeTaken = System.currentTimeMillis() - startTime;
            HttpServletRequest req = (HttpServletRequest) request;

            String requestId = MDC.get("requestId");

            if (timeTaken > 500) {
                log.warn("SLOW API [{} {}] took {} ms",
                        req.getMethod(),
                        req.getRequestURI(),
                        timeTaken);
            } else {
                log.info("API [{} {}] took {} ms",
                        req.getMethod(),
                        req.getRequestURI(),
                        timeTaken);
            }
        }
    }
}
