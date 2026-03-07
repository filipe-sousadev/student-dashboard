package com.filipe.neondesk.school.dto;

import com.filipe.neondesk.school.StudentStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class StudentUpdateRequest {
    @NotBlank public String name;
    @NotBlank public String course;
    @NotNull public StudentStatus status;
}
