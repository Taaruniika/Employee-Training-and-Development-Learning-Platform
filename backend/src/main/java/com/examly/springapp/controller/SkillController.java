package com.examly.springapp.controller;

import com.examly.springapp.model.Skill;
import com.examly.springapp.service.SkillService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class SkillController {
    private final SkillService service;

    public SkillController(SkillService service) { this.service = service; }

    @GetMapping
    public List<Skill> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Skill getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Skill create(@RequestBody Skill s) { return service.create(s); }

    @PutMapping("/{id}")
    public Skill update(@PathVariable Long id, @RequestBody Skill s) { return service.update(id, s); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
