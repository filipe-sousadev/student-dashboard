package com.filipe.neondesk.auth.dto;

public class AuthResponse {
    public String token;
    public UserInfo user;

    public AuthResponse(String token, UserInfo user) {
        this.token = token;
        this.user = user;
    }

    public static class UserInfo {
        public Long id;
        public String email;
        public String role;
        public String tenantId;

        public UserInfo(Long id, String email, String role, String tenantId) {
            this.id = id;
            this.email = email;
            this.role = role;
            this.tenantId = tenantId;
        }
    }
}
