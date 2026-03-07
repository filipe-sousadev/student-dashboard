package com.filipe.neondesk.admin.dto;

import com.filipe.neondesk.auth.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateUserRequest {
    @NotBlank @Email public String email;
    @NotBlank public String password;
    @NotNull public Role role;
}
