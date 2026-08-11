package com.examly.springapp.controller;

import com.examly.springapp.model.TrainingDocument;
import com.examly.springapp.service.TrainingDocumentService;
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
@RequestMapping("/api/training-documents")
public class TrainingDocumentController {
    private final TrainingDocumentService service;

    public TrainingDocumentController(TrainingDocumentService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrainingDocument> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public TrainingDocument getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public ResponseEntity<TrainingDocument> create(@RequestBody TrainingDocument entity) {
        return ResponseEntity.ok(service.create(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TrainingDocument> update(@PathVariable Long id, @RequestBody TrainingDocument entity) {
        return ResponseEntity.ok(service.update(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
