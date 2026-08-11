package com.examly.springapp.controller;

import com.examly.springapp.model.CourseProgress;
import com.examly.springapp.service.CourseProgressService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/course-progress")
public class CourseProgressController {
    private final CourseProgressService service;

    public CourseProgressController(CourseProgressService service) { this.service = service; }

    @GetMapping
    public List<CourseProgress> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public CourseProgress getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public CourseProgress create(@RequestBody CourseProgress cp) { return service.create(cp); }

    @PutMapping("/{id}")
    public CourseProgress update(@PathVariable Long id, @RequestBody CourseProgress cp) { return service.update(id, cp); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
