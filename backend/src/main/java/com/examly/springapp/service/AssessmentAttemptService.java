package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.AssessmentAttempt;
import com.examly.springapp.repository.AssessmentAttemptRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssessmentAttemptService {
    private final AssessmentAttemptRepository repository;

    public AssessmentAttemptService(AssessmentAttemptRepository repository) {
        this.repository = repository;
    }

    public List<AssessmentAttempt> getAll() { return repository.findAll(); }
    public AssessmentAttempt getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("AssessmentAttempt not found")); }
    public AssessmentAttempt create(AssessmentAttempt a) { return repository.save(a); }
    public AssessmentAttempt update(Long id, AssessmentAttempt a) { a.setId(id); return repository.save(a); }
    public void delete(Long id) { repository.deleteById(id); }
}
