package com.filipe.neondesk.admin.dto;

public class UserAdminResponse {
    public Long id;
    public String email;
    public String role;
    public String tenantId;

    public UserAdminResponse(Long id, String email, String role, String tenantId) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.tenantId = tenantId;
    }
}
