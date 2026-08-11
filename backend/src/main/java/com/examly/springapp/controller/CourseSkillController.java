package com.examly.springapp.controller;

import com.examly.springapp.model.CourseSkill;
import com.examly.springapp.service.CourseSkillService;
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
@RequestMapping("/api/course-skills")
public class CourseSkillController {
    private final CourseSkillService service;

    public CourseSkillController(CourseSkillService service) {
        this.service = service;
    }

    @GetMapping
    public List<CourseSkill> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public CourseSkill getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public ResponseEntity<CourseSkill> create(@RequestBody CourseSkill entity) {
        return ResponseEntity.ok(service.create(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CourseSkill> update(@PathVariable Long id, @RequestBody CourseSkill entity) {
        return ResponseEntity.ok(service.update(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
