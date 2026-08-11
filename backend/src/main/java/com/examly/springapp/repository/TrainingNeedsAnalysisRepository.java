package com.examly.springapp.repository;

import com.examly.springapp.model.TrainingNeedsAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrainingNeedsAnalysisRepository extends JpaRepository<TrainingNeedsAnalysis, Long> {
}
