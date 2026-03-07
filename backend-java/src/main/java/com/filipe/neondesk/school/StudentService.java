package com.filipe.neondesk.school;

import com.filipe.neondesk.auth.TenantContext;
import com.filipe.neondesk.exception.ConflictException;
import com.filipe.neondesk.exception.NotFoundException;
import com.filipe.neondesk.school.dto.StudentCreateRequest;
import com.filipe.neondesk.school.dto.StudentResponse;
import com.filipe.neondesk.school.dto.StudentUpdateRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repo;
    public StudentService(StudentRepository repo) { this.repo = repo; }

    public List<StudentResponse> list() {
        String tenantId = TenantContext.getTenantId();
        return repo.findAllByTenantId(tenantId).stream()
                .map(s -> new StudentResponse(s.getId(), s.getName(), s.getEmail(), s.getCourse(), s.getStatus()))
                .toList();
    }

    public StudentResponse get(Long id) {
        String tenantId = TenantContext.getTenantId();
        Student s = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Student not found"));
        return new StudentResponse(s.getId(), s.getName(), s.getEmail(), s.getCourse(), s.getStatus());
    }

    @Transactional
    public StudentResponse create(StudentCreateRequest req) {
        String tenantId = TenantContext.getTenantId();
        if (repo.existsByTenantIdAndEmail(tenantId, req.email)) throw new ConflictException("Email already exists");
        Student s = new Student(tenantId, req.name, req.email, req.course, req.status);
        Student saved = repo.save(s);
        return new StudentResponse(saved.getId(), saved.getName(), saved.getEmail(), saved.getCourse(), saved.getStatus());
    }

    @Transactional
    public StudentResponse update(Long id, StudentUpdateRequest req) {
        String tenantId = TenantContext.getTenantId();
        Student s = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Student not found"));
        s.setName(req.name);
        s.setCourse(req.course);
        s.setStatus(req.status);
        Student saved = repo.save(s);
        return new StudentResponse(saved.getId(), saved.getName(), saved.getEmail(), saved.getCourse(), saved.getStatus());
    }

    @Transactional
    public void delete(Long id) {
        String tenantId = TenantContext.getTenantId();
        Student s = repo.findByIdAndTenantId(id, tenantId).orElseThrow(() -> new NotFoundException("Student not found"));
        repo.delete(s);
    }
}
