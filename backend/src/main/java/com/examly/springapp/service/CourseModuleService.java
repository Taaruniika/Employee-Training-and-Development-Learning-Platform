package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.CourseModule;
import com.examly.springapp.repository.CourseModuleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseModuleService {
    private final CourseModuleRepository repository;

    public CourseModuleService(CourseModuleRepository repository) {
        this.repository = repository;
    }

    public List<CourseModule> getAll() { return repository.findAll(); }
    public CourseModule getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("CourseModule not found")); }
    public CourseModule create(CourseModule m) { return repository.save(m); }
    public CourseModule update(Long id, CourseModule m) { m.setId(id); return repository.save(m); }
    public void delete(Long id) { repository.deleteById(id); }
}
