package com.examly.springapp.repository;

import com.examly.springapp.model.TrainingBudget;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrainingBudgetRepository extends JpaRepository<TrainingBudget, Long> {
}
