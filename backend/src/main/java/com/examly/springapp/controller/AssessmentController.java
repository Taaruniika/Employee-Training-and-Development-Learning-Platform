package com.examly.springapp.controller;

import com.examly.springapp.model.Assessment;
import com.examly.springapp.service.AssessmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {
    private final AssessmentService service;

    public AssessmentController(AssessmentService service) { this.service = service; }

    @GetMapping
    public List<Assessment> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Assessment getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Assessment create(@RequestBody Assessment a) { return service.create(a); }

    @PutMapping("/{id}")
    public Assessment update(@PathVariable Long id, @RequestBody Assessment a) { return service.update(id, a); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
