package com.aacharya.timetablemanagement.service;

import com.aacharya.timetablemanagement.dto.*;
import com.aacharya.timetablemanagement.entity.Role;
import com.aacharya.timetablemanagement.entity.User;
import com.aacharya.timetablemanagement.exception.ConflictException;
import com.aacharya.timetablemanagement.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    // ADMIN-only account creation. Students and teachers are created in their own services.
    public UserResponseDTO createUser(UserRequestDTO req) {

        if (req.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException(
                    "Only ADMIN accounts are created here. Add students and teachers from their own pages.");
        }

        String username = req.getUsername().trim().toLowerCase();

        if (userRepository.findByUsername(username).isPresent()) {
            throw new ConflictException("Username already exists");
        }

        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole(Role.ADMIN);

        User saved = userRepository.save(user);
        return new UserResponseDTO(saved.getUserId(), saved.getUsername(), saved.getRole());
    }

    public LoginResponseDTO loginUser(LoginRequestDTO req) {

        String typed = req.getUsername().trim();

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(typed, req.getPassword()));

        User user = userRepository.findWithTeacherAndStudentByUsername(typed)
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        String name = user.getUsername();
        if (user.getRole() == Role.ADMIN) {
            name = "Administrator";
        } else if (user.getRole() == Role.TEACHER && user.getTeacher() != null) {
            name = user.getTeacher().getName();
        } else if (user.getRole() == Role.STUDENT && user.getStudent() != null) {
            name = user.getStudent().getName();
        }

        // Token uses the username stored in the DB, not what was typed
        String token = jwtService.generateToken(user.getUsername());

        return new LoginResponseDTO(token, user.getRole().name(), name, user.getUsername());
    }
}