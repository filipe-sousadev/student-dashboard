package com.filipe.neondesk.crm;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name="customers", indexes = {
        @Index(name="idx_customers_tenant", columnList = "tenantId")
})
public class Customer {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String tenantId;

    @NotBlank private String name;

    @Email
    @NotBlank
    @Column(nullable = false)
    private String email;

    private String company;

    @Enumerated(EnumType.STRING)
    @NotNull
    private CustomerStatus status = CustomerStatus.LEAD;

    public Customer() {}

    public Customer(String tenantId, String name, String email, String company, CustomerStatus status) {
        this.tenantId = tenantId;
        this.name = name;
        this.email = email;
        this.company = company;
        this.status = status == null ? CustomerStatus.LEAD : status;
    }

    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }

    public String getTenantId(){ return tenantId; }
    public void setTenantId(String tenantId){ this.tenantId = tenantId; }

    public String getName(){ return name; }
    public void setName(String name){ this.name = name; }

    public String getEmail(){ return email; }
    public void setEmail(String email){ this.email = email; }

    public String getCompany(){ return company; }
    public void setCompany(String company){ this.company = company; }

    public CustomerStatus getStatus(){ return status; }
    public void setStatus(CustomerStatus status){ this.status = status; }
}
