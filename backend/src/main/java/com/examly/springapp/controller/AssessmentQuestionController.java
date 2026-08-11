package com.examly.springapp.controller;

import com.examly.springapp.model.AssessmentQuestion;
import com.examly.springapp.service.AssessmentQuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessment-questions")
public class AssessmentQuestionController {
    private final AssessmentQuestionService service;

    public AssessmentQuestionController(AssessmentQuestionService service) { this.service = service; }

    @GetMapping
    public List<AssessmentQuestion> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public AssessmentQuestion getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public AssessmentQuestion create(@RequestBody AssessmentQuestion q) { return service.create(q); }

    @PutMapping("/{id}")
    public AssessmentQuestion update(@PathVariable Long id, @RequestBody AssessmentQuestion q) { return service.update(id, q); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
