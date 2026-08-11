package com.examly.springapp.repository;

import com.examly.springapp.model.AssessmentAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssessmentAttemptRepository extends JpaRepository<AssessmentAttempt, Long> {
}
