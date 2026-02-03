package com.example.products.security;

import io.micrometer.observation.Observation;
import io.micrometer.observation.ObservationRegistry;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.lang.NonNull;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Adds "user" tag to HTTP server observations so Grafana can show activity by username.
 */
@Component
public class UserTagObservationFilter extends OncePerRequestFilter {

    private final ObservationRegistry observationRegistry;

    public UserTagObservationFilter(ObservationRegistry observationRegistry) {
        this.observationRegistry = observationRegistry;
    }

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain) throws ServletException, IOException {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String user = (auth != null && auth.isAuthenticated() && auth.getPrincipal() != null)
                ? auth.getName()
                : "anonymous";
        Observation observation = observationRegistry.getCurrentObservation();
        if (observation != null) {
            observation.lowCardinalityKeyValue("user", user);
        }
        filterChain.doFilter(request, response);
    }
}
