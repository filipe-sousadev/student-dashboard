package com.filipe.neondesk.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class RegisterTenantRequest {
    @NotBlank public String orgName;
    @NotBlank @Email public String adminEmail;
    @NotBlank public String adminPassword;
}
