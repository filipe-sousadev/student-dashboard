package com.filipe.neondesk.school;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findAllByTenantId(String tenantId);
    Optional<Student> findByIdAndTenantId(Long id, String tenantId);
    boolean existsByTenantIdAndEmail(String tenantId, String email);
}
