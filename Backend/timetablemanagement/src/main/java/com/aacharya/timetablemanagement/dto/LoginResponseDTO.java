package com.aacharya.timetablemanagement.dto;

public class LoginResponseDTO {
    private final String token;
    private final String role;
    private final String name;
    private final String username;

    public LoginResponseDTO(String token, String role, String name, String username) {
        this.token = token; this.role = role; this.name = name; this.username = username;
    }
    public String getToken() { return token; }
    public String getRole() { return role; }
    public String getName() { return name; }
    public String getUsername() { return username; }
}