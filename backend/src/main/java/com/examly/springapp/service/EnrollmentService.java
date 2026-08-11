package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Enrollment;
import com.examly.springapp.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EnrollmentService {
    private final EnrollmentRepository repository;

    public EnrollmentService(EnrollmentRepository repository) {
        this.repository = repository;
    }

    public List<Enrollment> getAll() { return repository.findAll(); }
    public Enrollment getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Enrollment not found")); }
    public Enrollment create(Enrollment e) { return repository.save(e); }
    public Enrollment update(Long id, Enrollment e) { e.setId(id); return repository.save(e); }
    public void delete(Long id) { repository.deleteById(id); }
}
