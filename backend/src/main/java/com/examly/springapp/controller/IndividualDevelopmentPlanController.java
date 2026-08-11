package com.examly.springapp.controller;

import com.examly.springapp.model.IndividualDevelopmentPlan;
import com.examly.springapp.service.IndividualDevelopmentPlanService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/individual-development-plans")
public class IndividualDevelopmentPlanController {
    private final IndividualDevelopmentPlanService service;

    public IndividualDevelopmentPlanController(IndividualDevelopmentPlanService service) { this.service = service; }

    @GetMapping
    public List<IndividualDevelopmentPlan> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public IndividualDevelopmentPlan getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public IndividualDevelopmentPlan create(@RequestBody IndividualDevelopmentPlan idp) { return service.create(idp); }

    @PutMapping("/{id}")
    public IndividualDevelopmentPlan update(@PathVariable Long id, @RequestBody IndividualDevelopmentPlan idp) { return service.update(id, idp); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
