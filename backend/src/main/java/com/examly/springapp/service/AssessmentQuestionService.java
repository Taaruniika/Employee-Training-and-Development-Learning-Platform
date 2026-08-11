package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.AssessmentQuestion;
import com.examly.springapp.repository.AssessmentQuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssessmentQuestionService {
    private final AssessmentQuestionRepository repository;

    public AssessmentQuestionService(AssessmentQuestionRepository repository) {
        this.repository = repository;
    }

    public List<AssessmentQuestion> getAll() { return repository.findAll(); }
    public AssessmentQuestion getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("AssessmentQuestion not found")); }
    public AssessmentQuestion create(AssessmentQuestion q) { return repository.save(q); }
    public AssessmentQuestion update(Long id, AssessmentQuestion q) { q.setId(id); return repository.save(q); }
    public void delete(Long id) { repository.deleteById(id); }
}
