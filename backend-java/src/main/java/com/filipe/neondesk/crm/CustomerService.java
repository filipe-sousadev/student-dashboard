package com.filipe.neondesk.crm;

import com.filipe.neondesk.auth.TenantContext;
import com.filipe.neondesk.crm.dto.CustomerCreateRequest;
import com.filipe.neondesk.crm.dto.CustomerResponse;
import com.filipe.neondesk.crm.dto.CustomerUpdateRequest;
import com.filipe.neondesk.exception.ConflictException;
import com.filipe.neondesk.exception.NotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {
    private final CustomerRepository repo;
    public CustomerService(CustomerRepository repo) { this.repo = repo; }

    public List<CustomerResponse> list() {
        String tenantId = TenantContext.getTenantId();
        return repo.findAllByTenantId(tenantId).stream()
                .map(c -> new CustomerResponse(c.getId(), c.getName(), c.getEmail(), c.getCompany(), c.getStatus()))
                .toList();
    }

    public CustomerResponse get(Long id) {
        String tenantId = TenantContext.getTenantId();
        Customer c = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Customer not found"));
        return new CustomerResponse(c.getId(), c.getName(), c.getEmail(), c.getCompany(), c.getStatus());
    }

    @Transactional
    public CustomerResponse create(CustomerCreateRequest req) {
        String tenantId = TenantContext.getTenantId();
        if (repo.existsByTenantIdAndEmail(tenantId, req.email)) throw new ConflictException("Email already exists");
        Customer c = new Customer(tenantId, req.name, req.email, req.company, req.status);
        Customer saved = repo.save(c);
        return new CustomerResponse(saved.getId(), saved.getName(), saved.getEmail(), saved.getCompany(), saved.getStatus());
    }

    @Transactional
    public CustomerResponse update(Long id, CustomerUpdateRequest req) {
        String tenantId = TenantContext.getTenantId();
        Customer c = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Customer not found"));
        c.setName(req.name);
        c.setCompany(req.company);
        c.setStatus(req.status);
        Customer saved = repo.save(c);
        return new CustomerResponse(saved.getId(), saved.getName(), saved.getEmail(), saved.getCompany(), saved.getStatus());
    }

    @Transactional
    public void delete(Long id) {
        String tenantId = TenantContext.getTenantId();
        Customer c = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Customer not found"));
        repo.delete(c);
    }
}
