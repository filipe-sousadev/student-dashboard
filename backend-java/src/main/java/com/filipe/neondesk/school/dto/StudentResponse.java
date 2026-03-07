package com.filipe.neondesk.school.dto;

import com.filipe.neondesk.school.StudentStatus;

public class StudentResponse {
    public Long id;
    public String name;
    public String email;
    public String course;
    public StudentStatus status;

    public StudentResponse(Long id, String name, String email, String course, StudentStatus status) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.course = course;
        this.status = status;
    }
}
