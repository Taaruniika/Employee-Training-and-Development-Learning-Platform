package com.examly.springapp.repository;

import com.examly.springapp.model.TrainingDocument;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrainingDocumentRepository extends JpaRepository<TrainingDocument, Long> {
}
