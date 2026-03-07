package com.filipe.neondesk.admin;

import com.filipe.neondesk.admin.dto.CreateUserRequest;
import com.filipe.neondesk.admin.dto.UpdateUserRoleRequest;
import com.filipe.neondesk.admin.dto.UserAdminResponse;
import com.filipe.neondesk.auth.UserPrincipal;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {
    private final AdminUserService service;

    public AdminUserController(AdminUserService service) {
        this.service = service;
    }

    @GetMapping
    public List<UserAdminResponse> list() {
        return service.listUsers();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserAdminResponse create(@Valid @RequestBody CreateUserRequest req) {
        return service.createUser(req);
    }

    @PutMapping("/{id}/role")
    public UserAdminResponse updateRole(@PathVariable Long id, @Valid @RequestBody UpdateUserRoleRequest req) {
        return service.updateRole(id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, Authentication auth) {
        UserPrincipal principal = (UserPrincipal) auth.getPrincipal();
        service.deleteUser(id, principal.userId());
    }
}
