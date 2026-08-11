package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Certification;
import com.examly.springapp.repository.CertificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CertificationService {
    private final CertificationRepository repository;

    public CertificationService(CertificationRepository repository) {
        this.repository = repository;
    }

    public List<Certification> getAll() { return repository.findAll(); }
    public Certification getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Certification not found")); }
    public Certification create(Certification c) { return repository.save(c); }
    public Certification update(Long id, Certification c) { c.setId(id); return repository.save(c); }
    public void delete(Long id) { repository.deleteById(id); }
}
