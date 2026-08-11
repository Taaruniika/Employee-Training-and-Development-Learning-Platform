package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.EmployeeSkill;
import com.examly.springapp.repository.EmployeeSkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeSkillService {
    private final EmployeeSkillRepository repository;

    public EmployeeSkillService(EmployeeSkillRepository repository) {
        this.repository = repository;
    }

    public List<EmployeeSkill> getAll() { return repository.findAll(); }
    public EmployeeSkill getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("EmployeeSkill not found")); }
    public EmployeeSkill create(EmployeeSkill s) { return repository.save(s); }
    public EmployeeSkill update(Long id, EmployeeSkill s) { s.setId(id); return repository.save(s); }
    public void delete(Long id) { repository.deleteById(id); }
}
