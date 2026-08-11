package com.examly.springapp.controller;

import com.examly.springapp.model.TrainingExpense;
import com.examly.springapp.service.TrainingExpenseService;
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
@RequestMapping("/api/training-expenses")
public class TrainingExpenseController {
    private final TrainingExpenseService service;

    public TrainingExpenseController(TrainingExpenseService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrainingExpense> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public TrainingExpense getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public ResponseEntity<TrainingExpense> create(@RequestBody TrainingExpense entity) {
        return ResponseEntity.ok(service.create(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TrainingExpense> update(@PathVariable Long id, @RequestBody TrainingExpense entity) {
        return ResponseEntity.ok(service.update(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
