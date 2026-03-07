package com.filipe.neondesk.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findAllByTenantId(String tenantId);
    Optional<User> findByIdAndTenantId(Long id, String tenantId);
    boolean existsByTenantIdAndEmail(String tenantId, String email);
}
