package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.ILTSession;
import com.examly.springapp.repository.ILTSessionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ILTSessionService {
    private final ILTSessionRepository repository;

    public ILTSessionService(ILTSessionRepository repository) {
        this.repository = repository;
    }

    public List<ILTSession> getAll() { return repository.findAll(); }
    public ILTSession getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("ILTSession not found")); }
    public ILTSession create(ILTSession s) { return repository.save(s); }
    public ILTSession update(Long id, ILTSession s) { s.setId(id); return repository.save(s); }
    public void delete(Long id) { repository.deleteById(id); }
}
