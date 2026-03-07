package com.filipe.neondesk.auth;

public record UserPrincipal(Long userId, String tenantId, String role) {}
