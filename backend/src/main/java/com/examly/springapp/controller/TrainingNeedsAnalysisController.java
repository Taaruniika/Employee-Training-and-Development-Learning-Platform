package com.examly.springapp.controller;

import com.examly.springapp.model.TrainingNeedsAnalysis;
import com.examly.springapp.service.TrainingNeedsAnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/training-needs")
public class TrainingNeedsAnalysisController {
    private final TrainingNeedsAnalysisService service;

    public TrainingNeedsAnalysisController(TrainingNeedsAnalysisService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrainingNeedsAnalysis> getAll() {
        return service.getAll();
    }

    @PostMapping
    public ResponseEntity<TrainingNeedsAnalysis> create(@RequestBody TrainingNeedsAnalysis analysis) {
        return ResponseEntity.ok(service.create(analysis));
    }
}
