package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.SessionBooking;
import com.examly.springapp.repository.SessionBookingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SessionBookingService {
    private final SessionBookingRepository repository;

    public SessionBookingService(SessionBookingRepository repository) {
        this.repository = repository;
    }

    public List<SessionBooking> getAll() { return repository.findAll(); }
    public SessionBooking getById(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("SessionBooking not found")); }
    public SessionBooking create(SessionBooking s) { return repository.save(s); }
    public SessionBooking update(Long id, SessionBooking s) { s.setId(id); return repository.save(s); }
    public void delete(Long id) { repository.deleteById(id); }
}
