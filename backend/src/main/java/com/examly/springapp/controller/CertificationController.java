package com.examly.springapp.controller;

import com.examly.springapp.model.Certification;
import com.examly.springapp.service.CertificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certifications")
public class CertificationController {
    private final CertificationService service;

    public CertificationController(CertificationService service) { this.service = service; }

    @GetMapping
    public List<Certification> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Certification getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Certification create(@RequestBody Certification c) { return service.create(c); }

    @PutMapping("/{id}")
    public Certification update(@PathVariable Long id, @RequestBody Certification c) { return service.update(id, c); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
