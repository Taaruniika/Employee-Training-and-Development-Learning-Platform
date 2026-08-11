package com.examly.springapp.controller;

import com.examly.springapp.model.SessionBooking;
import com.examly.springapp.service.SessionBookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/session-bookings")
public class SessionBookingController {
    private final SessionBookingService service;

    public SessionBookingController(SessionBookingService service) { this.service = service; }

    @GetMapping
    public List<SessionBooking> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public SessionBooking getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public SessionBooking create(@RequestBody SessionBooking s) { return service.create(s); }

    @PutMapping("/{id}")
    public SessionBooking update(@PathVariable Long id, @RequestBody SessionBooking s) { return service.update(id, s); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
