package com.examly.springapp.model;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

public enum Role {
    ADMIN,
    MANAGER,
    EMPLOYEE;

    public GrantedAuthority toSpringAuthority() {
        return new SimpleGrantedAuthority("ROLE_" + name());
    }
}
