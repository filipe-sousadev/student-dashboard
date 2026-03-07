package com.filipe.neondesk.auth;

import com.filipe.neondesk.auth.dto.AuthResponse;
import com.filipe.neondesk.auth.dto.LoginRequest;
import com.filipe.neondesk.auth.dto.RegisterTenantRequest;
import com.filipe.neondesk.exception.ConflictException;
import com.filipe.neondesk.exception.UnauthorizedException;
import com.filipe.neondesk.tenant.Tenant;
import com.filipe.neondesk.tenant.TenantPlan;
import com.filipe.neondesk.tenant.TenantRepository;
import com.filipe.neondesk.user.User;
import com.filipe.neondesk.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;

@Service
public class AuthService {

    private final TenantRepository tenantRepo;
    private final UserRepository userRepo;
    private final JwtService jwt = new JwtService();

    public AuthService(TenantRepository tenantRepo, UserRepository userRepo) {
        this.tenantRepo = tenantRepo;
        this.userRepo = userRepo;
    }

    @Transactional
    public AuthResponse registerTenant(RegisterTenantRequest req) {
        if (userRepo.existsByEmail(req.adminEmail)) {
            throw new ConflictException("Email already exists");
        }

        String tenantId = slugify(req.orgName);
        if (tenantRepo.existsById(tenantId)) {
            tenantId = tenantId + "-" + randomSuffix(4);
        }

        Tenant tenant = new Tenant(tenantId, req.orgName, TenantPlan.PRO);
        tenantRepo.save(tenant);

        String hash = PasswordHasher.hash(req.adminPassword);
        User admin = new User(tenantId, req.adminEmail, hash, Role.ADMIN);
        userRepo.save(admin);

        String token = jwt.sign(String.valueOf(admin.getId()), tenantId, admin.getRole());
        return new AuthResponse(token, new AuthResponse.UserInfo(admin.getId(), admin.getEmail(), admin.getRole().name(), tenantId));
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepo.findByEmail(req.email).orElseThrow(() -> new UnauthorizedException("Invalid credentials"));
        if (!PasswordHasher.verify(req.password, user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid credentials");
        }
        String token = jwt.sign(String.valueOf(user.getId()), user.getTenantId(), user.getRole());
        return new AuthResponse(token, new AuthResponse.UserInfo(user.getId(), user.getEmail(), user.getRole().name(), user.getTenantId()));
    }

    private static String slugify(String in) {
        String s = Normalizer.normalize(in, Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        s = s.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        if (s.isBlank()) s = "tenant";
        return s;
    }

    private static String randomSuffix(int n) {
        String chars = "abcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder sb = new StringBuilder();
        for (int i=0;i<n;i++) sb.append(chars.charAt((int)(Math.random()*chars.length())));
        return sb.toString();
    }
}
