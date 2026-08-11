package com.examly.springapp.dto;

public record AuthResponse(String token, String email, String role) {
}
