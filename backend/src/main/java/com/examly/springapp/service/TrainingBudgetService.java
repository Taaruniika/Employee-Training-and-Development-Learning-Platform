package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.TrainingBudget;
import com.examly.springapp.repository.TrainingBudgetRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingBudgetService {
    private final TrainingBudgetRepository repository;

    public TrainingBudgetService(TrainingBudgetRepository repository) {
        this.repository = repository;
    }

    public List<TrainingBudget> getAll() { return repository.findAll(); }
    public TrainingBudget getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("TrainingBudget not found")); }
    public TrainingBudget create(TrainingBudget b) { return repository.save(b); }
    public TrainingBudget update(Long id, TrainingBudget b) { b.setId(id); return repository.save(b); }
    public void delete(Long id) { repository.deleteById(id); }
}
