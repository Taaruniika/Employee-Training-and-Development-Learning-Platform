package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.IndividualDevelopmentPlan;
import com.examly.springapp.repository.IndividualDevelopmentPlanRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IndividualDevelopmentPlanService {
    private final IndividualDevelopmentPlanRepository repository;

    public IndividualDevelopmentPlanService(IndividualDevelopmentPlanRepository repository) {
        this.repository = repository;
    }

    public List<IndividualDevelopmentPlan> getAll() { return repository.findAll(); }
    public IndividualDevelopmentPlan getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("IDP not found")); }
    public IndividualDevelopmentPlan create(IndividualDevelopmentPlan p) { return repository.save(p); }
    public IndividualDevelopmentPlan update(Long id, IndividualDevelopmentPlan p) { p.setId(id); return repository.save(p); }
    public void delete(Long id) { repository.deleteById(id); }
}
