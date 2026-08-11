package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.CourseProgress;
import com.examly.springapp.repository.CourseProgressRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseProgressService {
    private final CourseProgressRepository repository;

    public CourseProgressService(CourseProgressRepository repository) {
        this.repository = repository;
    }

    public List<CourseProgress> getAll() { return repository.findAll(); }
    public CourseProgress getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("CourseProgress not found")); }
    public CourseProgress create(CourseProgress p) { return repository.save(p); }
    public CourseProgress update(Long id, CourseProgress p) { p.setId(id); return repository.save(p); }
    public void delete(Long id) { repository.deleteById(id); }
}
