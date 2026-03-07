package com.filipe.neondesk.crm.dto;

import com.filipe.neondesk.crm.CustomerStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CustomerCreateRequest {
    @NotBlank public String name;
    @NotBlank @Email public String email;
    public String company;
    @NotNull public CustomerStatus status;
}
