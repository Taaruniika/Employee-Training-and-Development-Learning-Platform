package com.examly.springapp.controller;

import com.examly.springapp.model.TrainingBudget;
import com.examly.springapp.service.TrainingBudgetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/training-budgets")
public class TrainingBudgetController {
    private final TrainingBudgetService service;

    public TrainingBudgetController(TrainingBudgetService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrainingBudget> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public TrainingBudget getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public ResponseEntity<TrainingBudget> create(@RequestBody TrainingBudget entity) {
        return ResponseEntity.ok(service.create(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TrainingBudget> update(@PathVariable Long id, @RequestBody TrainingBudget entity) {
        return ResponseEntity.ok(service.update(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
