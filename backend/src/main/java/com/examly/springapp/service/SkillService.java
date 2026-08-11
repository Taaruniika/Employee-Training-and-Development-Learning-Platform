package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Skill;
import com.examly.springapp.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillService {
    private final SkillRepository repository;

    public SkillService(SkillRepository repository) {
        this.repository = repository;
    }

    public List<Skill> getAll() { return repository.findAll(); }
    public Skill getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Skill not found")); }
    public Skill create(Skill s) { return repository.save(s); }
    public Skill update(Long id, Skill s) { s.setId(id); return repository.save(s); }
    public void delete(Long id) { repository.deleteById(id); }
}
