package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.CourseSkill;
import com.examly.springapp.repository.CourseSkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseSkillService {
    private final CourseSkillRepository repository;

    public CourseSkillService(CourseSkillRepository repository) {
        this.repository = repository;
    }

    public List<CourseSkill> getAll() { return repository.findAll(); }
    public CourseSkill getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("CourseSkill not found")); }
    public CourseSkill create(CourseSkill s) { return repository.save(s); }
    public CourseSkill update(Long id, CourseSkill s) { s.setId(id); return repository.save(s); }
    public void delete(Long id) { repository.deleteById(id); }
}
