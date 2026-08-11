package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.TrainingExpense;
import com.examly.springapp.repository.TrainingExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingExpenseService {
    private final TrainingExpenseRepository repository;

    public TrainingExpenseService(TrainingExpenseRepository repository) {
        this.repository = repository;
    }

    public List<TrainingExpense> getAll() { return repository.findAll(); }
    public TrainingExpense getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("TrainingExpense not found")); }
    public TrainingExpense create(TrainingExpense t) { return repository.save(t); }
    public TrainingExpense update(Long id, TrainingExpense t) { t.setId(id); return repository.save(t); }
    public void delete(Long id) { repository.deleteById(id); }
}
