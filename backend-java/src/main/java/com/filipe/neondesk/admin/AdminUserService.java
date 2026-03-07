package com.filipe.neondesk.admin;

import com.filipe.neondesk.admin.dto.CreateUserRequest;
import com.filipe.neondesk.admin.dto.UpdateUserRoleRequest;
import com.filipe.neondesk.admin.dto.UserAdminResponse;
import com.filipe.neondesk.auth.PasswordHasher;
import com.filipe.neondesk.auth.TenantContext;
import com.filipe.neondesk.exception.ConflictException;
import com.filipe.neondesk.exception.NotFoundException;
import com.filipe.neondesk.exception.UnauthorizedException;
import com.filipe.neondesk.user.User;
import com.filipe.neondesk.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminUserService {
    private final UserRepository userRepo;

    public AdminUserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public List<UserAdminResponse> listUsers() {
        String tenantId = TenantContext.getTenantId();
        return userRepo.findAllByTenantId(tenantId).stream()
                .map(u -> new UserAdminResponse(u.getId(), u.getEmail(), u.getRole().name(), u.getTenantId()))
                .toList();
    }

    @Transactional
    public UserAdminResponse createUser(CreateUserRequest req) {
        String tenantId = TenantContext.getTenantId();
        if (userRepo.existsByTenantIdAndEmail(tenantId, req.email)) {
            throw new ConflictException("Email already exists in this workspace");
        }
        User user = new User(tenantId, req.email, PasswordHasher.hash(req.password), req.role);
        User saved = userRepo.save(user);
        return new UserAdminResponse(saved.getId(), saved.getEmail(), saved.getRole().name(), saved.getTenantId());
    }

    @Transactional
    public UserAdminResponse updateRole(Long id, UpdateUserRoleRequest req) {
        String tenantId = TenantContext.getTenantId();
        User user = userRepo.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new NotFoundException("User not found"));
        user.setRole(req.role);
        User saved = userRepo.save(user);
        return new UserAdminResponse(saved.getId(), saved.getEmail(), saved.getRole().name(), saved.getTenantId());
    }

    @Transactional
    public void deleteUser(Long id, Long currentUserId) {
        String tenantId = TenantContext.getTenantId();
        if (id.equals(currentUserId)) {
            throw new UnauthorizedException("You cannot delete your own account");
        }
        User user = userRepo.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new NotFoundException("User not found"));
        userRepo.delete(user);
    }
}
