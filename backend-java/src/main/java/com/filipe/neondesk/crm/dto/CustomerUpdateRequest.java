package com.filipe.neondesk.crm.dto;

import com.filipe.neondesk.crm.CustomerStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CustomerUpdateRequest {
    @NotBlank public String name;
    public String company;
    @NotNull public CustomerStatus status;
}
