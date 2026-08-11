package com.examly.springapp.repository;

import com.examly.springapp.model.TrainingExpense;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrainingExpenseRepository extends JpaRepository<TrainingExpense, Long> {
}
