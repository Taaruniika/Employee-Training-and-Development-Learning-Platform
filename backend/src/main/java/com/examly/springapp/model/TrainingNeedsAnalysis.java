package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "training_needs_analysis")
public class TrainingNeedsAnalysis {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long employeeId;
    @Column(length = 4000)
    private String summary;
    private String priority;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
}
