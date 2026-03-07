package com.filipe.neondesk.crm;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    List<Customer> findAllByTenantId(String tenantId);
    Optional<Customer> findByIdAndTenantId(Long id, String tenantId);
    boolean existsByTenantIdAndEmail(String tenantId, String email);
}
