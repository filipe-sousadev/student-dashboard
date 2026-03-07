package com.filipe.neondesk.school.dto;

import com.filipe.neondesk.school.StudentStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class StudentCreateRequest {
    @NotBlank public String name;
    @NotBlank @Email public String email;
    @NotBlank public String course;
    @NotNull public StudentStatus status;
}
