package com.examly.springapp.dto;

public record AuthRequest(String fullName, String email, String password, String phone, com.examly.springapp.model.Role role) {
}
