package com.examly.springapp.controller;

import com.examly.springapp.model.AssessmentAttempt;
import com.examly.springapp.service.AssessmentAttemptService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessment-attempts")
public class AssessmentAttemptController {
    private final AssessmentAttemptService service;

    public AssessmentAttemptController(AssessmentAttemptService service) { this.service = service; }

    @GetMapping
    public List<AssessmentAttempt> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public AssessmentAttempt getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public AssessmentAttempt create(@RequestBody AssessmentAttempt a) { return service.create(a); }

    @PutMapping("/{id}")
    public AssessmentAttempt update(@PathVariable Long id, @RequestBody AssessmentAttempt a) { return service.update(id, a); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
