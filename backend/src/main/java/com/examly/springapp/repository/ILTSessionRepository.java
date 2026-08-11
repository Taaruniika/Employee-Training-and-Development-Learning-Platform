package com.examly.springapp.repository;

import com.examly.springapp.model.ILTSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ILTSessionRepository extends JpaRepository<ILTSession, Long> {
}
