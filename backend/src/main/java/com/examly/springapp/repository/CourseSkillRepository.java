package com.examly.springapp.repository;

import com.examly.springapp.model.CourseSkill;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseSkillRepository extends JpaRepository<CourseSkill, Long> {
}
