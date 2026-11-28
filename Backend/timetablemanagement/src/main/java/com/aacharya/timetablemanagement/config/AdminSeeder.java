package com.aacharya.timetablemanagement.config;

import com.aacharya.timetablemanagement.entity.Role;
import com.aacharya.timetablemanagement.entity.User;
import com.aacharya.timetablemanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.admin-username:admin@acharya.edu}")
    private String adminUsername;

    @Value("${app.seed.admin-password:ChangeMe@123}")
    private String adminPassword;

    public AdminSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        String username = adminUsername.trim().toLowerCase();

        // Create the seed admin only if this username doesn't exist yet
        if (userRepository.findByUsername(username).isEmpty()) {
            userRepository.save(new User(username,
                    passwordEncoder.encode(adminPassword), Role.ADMIN));
        }
    }
}