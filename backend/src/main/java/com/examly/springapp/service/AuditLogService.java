package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogService {
    private final AuditLogRepository repository;

    public AuditLogService(AuditLogRepository repository) {
        this.repository = repository;
    }

    public List<AuditLog> getAll() { return repository.findAll(); }
    public AuditLog getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("AuditLog not found")); }
    public AuditLog create(AuditLog a) { return repository.save(a); }
    public AuditLog update(Long id, AuditLog a) { a.setId(id); return repository.save(a); }
    public void delete(Long id) { repository.deleteById(id); }
}
