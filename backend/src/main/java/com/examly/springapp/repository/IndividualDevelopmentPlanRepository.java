package com.examly.springapp.repository;

import com.examly.springapp.model.IndividualDevelopmentPlan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IndividualDevelopmentPlanRepository extends JpaRepository<IndividualDevelopmentPlan, Long> {
}
