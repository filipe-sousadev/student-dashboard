package com.filipe.neondesk.admin.dto;

import com.filipe.neondesk.auth.Role;
import jakarta.validation.constraints.NotNull;

public class UpdateUserRoleRequest {
    @NotNull public Role role;
}
