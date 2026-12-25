package com.aacharya.timetablemanagement.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class StudentUpdateRequestDTO {

    // Student profile information
    @NotBlank(message = "Student name is required")
    private String name;

    // The email is also the login username
    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email address")
    @Pattern(regexp = "^[a-z]+\\.[a-z]+[0-9]{0,2}@aacharyaacademy\\.in$",
            flags = Pattern.Flag.CASE_INSENSITIVE,
            message = "Email must look like name.surname@aacharyaacademy.in")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[0-9]{10}$",
            message = "Phone number must contain exactly 10 digits")
    private String phone;

    // Batch assignment
    @NotNull(message = "Batch ID is required")
    private Long batchId;

    public StudentUpdateRequestDTO() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public Long getBatchId() {
        return batchId;
    }

    public void setBatchId(Long batchId) {
        this.batchId = batchId;
    }
}