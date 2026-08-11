package com.examly.springapp.controller;

import com.examly.springapp.model.CourseModule;
import com.examly.springapp.service.CourseModuleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/course-modules")
public class CourseModuleController {
    private final CourseModuleService service;

    public CourseModuleController(CourseModuleService service) { this.service = service; }

    @GetMapping
    public List<CourseModule> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public CourseModule getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public CourseModule create(@RequestBody CourseModule cm) { return service.create(cm); }

    @PutMapping("/{id}")
    public CourseModule update(@PathVariable Long id, @RequestBody CourseModule cm) { return service.update(id, cm); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
