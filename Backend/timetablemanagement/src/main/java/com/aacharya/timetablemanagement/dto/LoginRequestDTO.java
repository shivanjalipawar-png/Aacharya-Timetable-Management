package com.aacharya.timetablemanagement.dto;

import jakarta.validation.constraints.NotBlank;

public class LoginRequestDTO {

    // Holds the user's email. The JSON key stays "username" so the frontend keeps working.
    @NotBlank(message = "Email is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}