package com.filipe.neondesk.crm.dto;

import com.filipe.neondesk.crm.CustomerStatus;

public class CustomerResponse {
    public Long id;
    public String name;
    public String email;
    public String company;
    public CustomerStatus status;

    public CustomerResponse(Long id, String name, String email, String company, CustomerStatus status) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.company = company;
        this.status = status;
    }
}
