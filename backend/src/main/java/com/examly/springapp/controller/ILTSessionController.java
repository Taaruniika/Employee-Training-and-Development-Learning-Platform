package com.examly.springapp.controller;

import com.examly.springapp.model.ILTSession;
import com.examly.springapp.service.ILTSessionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ilt-sessions")
public class ILTSessionController {
    private final ILTSessionService service;

    public ILTSessionController(ILTSessionService service) { this.service = service; }

    @GetMapping
    public List<ILTSession> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ILTSession getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public ILTSession create(@RequestBody ILTSession s) { return service.create(s); }

    @PutMapping("/{id}")
    public ILTSession update(@PathVariable Long id, @RequestBody ILTSession s) { return service.update(id, s); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
