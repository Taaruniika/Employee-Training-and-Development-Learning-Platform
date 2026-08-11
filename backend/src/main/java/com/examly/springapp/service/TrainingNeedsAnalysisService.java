package com.examly.springapp.service;

import com.examly.springapp.model.TrainingNeedsAnalysis;
import com.examly.springapp.repository.TrainingNeedsAnalysisRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingNeedsAnalysisService {
    private final TrainingNeedsAnalysisRepository repository;

    public TrainingNeedsAnalysisService(TrainingNeedsAnalysisRepository repository) {
        this.repository = repository;
    }

    public List<TrainingNeedsAnalysis> getAll() {
        return repository.findAll();
    }

    public TrainingNeedsAnalysis create(TrainingNeedsAnalysis analysis) {
        return repository.save(analysis);
    }
}
