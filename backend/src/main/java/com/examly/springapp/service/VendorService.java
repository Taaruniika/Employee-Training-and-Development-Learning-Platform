package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Vendor;
import com.examly.springapp.repository.VendorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VendorService {
    private final VendorRepository repository;

    public VendorService(VendorRepository repository) {
        this.repository = repository;
    }

    public List<Vendor> getAll() { return repository.findAll(); }
    public Vendor getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Vendor not found")); }
    public Vendor create(Vendor v) { return repository.save(v); }
    public Vendor update(Long id, Vendor v) { v.setId(id); return repository.save(v); }
    public void delete(Long id) { repository.deleteById(id); }
}
