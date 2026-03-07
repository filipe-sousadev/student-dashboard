package com.filipe.neondesk.tenant;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

import java.time.Instant;

@Entity
@Table(name="tenants")
public class Tenant {
    @Id
    private String id;

    @NotBlank
    private String name;

    @Enumerated(EnumType.STRING)
    private TenantPlan plan = TenantPlan.BASIC;

    private Instant createdAt = Instant.now();

    public Tenant() {}

    public Tenant(String id, String name, TenantPlan plan) {
        this.id = id;
        this.name = name;
        this.plan = plan == null ? TenantPlan.BASIC : plan;
    }

    public String getId(){ return id; }
    public void setId(String id){ this.id = id; }

    public String getName(){ return name; }
    public void setName(String name){ this.name = name; }

    public TenantPlan getPlan(){ return plan; }
    public void setPlan(TenantPlan plan){ this.plan = plan; }

    public Instant getCreatedAt(){ return createdAt; }
    public void setCreatedAt(Instant createdAt){ this.createdAt = createdAt; }
}
