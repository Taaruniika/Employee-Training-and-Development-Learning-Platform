package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Assessment;
import com.examly.springapp.repository.AssessmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssessmentService {
    private final AssessmentRepository repository;

    public AssessmentService(AssessmentRepository repository) {
        this.repository = repository;
    }

    public List<Assessment> getAll() { return repository.findAll(); }
    public Assessment getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Assessment not found")); }
    public Assessment create(Assessment a) { return repository.save(a); }
    public Assessment update(Long id, Assessment a) { a.setId(id); return repository.save(a); }
    public void delete(Long id) { repository.deleteById(id); }
}
