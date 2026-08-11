package com.examly.springapp.repository;

import com.examly.springapp.model.SessionBooking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionBookingRepository extends JpaRepository<SessionBooking, Long> {
}
