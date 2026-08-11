package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.TrainingDocument;
import com.examly.springapp.repository.TrainingDocumentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingDocumentService {
    private final TrainingDocumentRepository repository;

    public TrainingDocumentService(TrainingDocumentRepository repository) {
        this.repository = repository;
    }

    public List<TrainingDocument> getAll() { return repository.findAll(); }
    public TrainingDocument getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("TrainingDocument not found")); }
    public TrainingDocument create(TrainingDocument d) { return repository.save(d); }
    public TrainingDocument update(Long id, TrainingDocument d) { d.setId(id); return repository.save(d); }
    public void delete(Long id) { repository.deleteById(id); }
}
