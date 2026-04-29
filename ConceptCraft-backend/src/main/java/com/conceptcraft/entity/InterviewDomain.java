package com.conceptcraft.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class InterviewDomain {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // e.g., "Java Full Stack Developer", "MERN Stack Developer"
    private String domainName;

    // Description: "Complete roadmap questions for Java FSD"
    private String description;

    // Is domain mein kaunse topics cover honge
    // e.g., ["Core Java", "OOPs", "Spring Boot", "MySQL", "React"]
    @ElementCollection
    private List<String> coveredTopics;
    private Long userId;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getDomainName() { return domainName; }
    public void setDomainName(String domainName) { this.domainName = domainName; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public List<String> getCoveredTopics() { return coveredTopics; }
    public void setCoveredTopics(List<String> coveredTopics) { this.coveredTopics = coveredTopics; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}