package com.filipe.neondesk.school;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name="students", indexes = {
        @Index(name="idx_students_tenant", columnList = "tenantId"),
        @Index(name="idx_students_email_tenant", columnList = "tenantId,email", unique = true)
})
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String tenantId;

    @NotBlank private String name;

    @Email @NotBlank
    @Column(nullable = false)
    private String email;

    @NotBlank private String course;

    @Enumerated(EnumType.STRING)
    @NotNull
    private StudentStatus status = StudentStatus.ACTIVE;

    public Student() {}

    public Student(String tenantId, String name, String email, String course, StudentStatus status) {
        this.tenantId = tenantId;
        this.name = name;
        this.email = email;
        this.course = course;
        this.status = status == null ? StudentStatus.ACTIVE : status;
    }

    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }

    public String getTenantId(){ return tenantId; }
    public void setTenantId(String tenantId){ this.tenantId = tenantId; }

    public String getName(){ return name; }
    public void setName(String name){ this.name = name; }

    public String getEmail(){ return email; }
    public void setEmail(String email){ this.email = email; }

    public String getCourse(){ return course; }
    public void setCourse(String course){ this.course = course; }

    public StudentStatus getStatus(){ return status; }
    public void setStatus(StudentStatus status){ this.status = status; }
}
