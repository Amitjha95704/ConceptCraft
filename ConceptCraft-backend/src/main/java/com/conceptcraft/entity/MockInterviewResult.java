//package com.conceptcraft.entity;
//
//import jakarta.persistence.*;
//import java.time.LocalDateTime;
//
//@Entity
//public class MockInterviewResult {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String domainName;
//    private String roundType; // APTITUDE, DSA, THEORY
//    private int totalScore;   // Total score obtained
//
//    @Column(columnDefinition = "TEXT") // Lambe content ke liye TEXT use karein
//    private String jsonContent; // Pura Q&A aur Feedback JSON format me save hoga
//
//    private LocalDateTime createdAt;
//
//    public MockInterviewResult() {
//        this.createdAt = LocalDateTime.now();
//    }
//
//    // Getters and Setters
//    public Long getId() { return id; }
//    public void setId(Long id) { this.id = id; }
//    public String getDomainName() { return domainName; }
//    public void setDomainName(String domainName) { this.domainName = domainName; }
//    public String getRoundType() { return roundType; }
//    public void setRoundType(String roundType) { this.roundType = roundType; }
//    public int getTotalScore() { return totalScore; }
//    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }
//    public String getJsonContent() { return jsonContent; }
//    public void setJsonContent(String jsonContent) { this.jsonContent = jsonContent; }
//    public LocalDateTime getCreatedAt() { return createdAt; }
//    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
//}

package com.conceptcraft.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class MockInterviewResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String domainName;
    private String roundType;
    private int totalScore;
    
    @Column(columnDefinition = "TEXT")
    private String jsonContent;

    // 🟢 NEW: Link Result to Specific User
    private Long userId; 

    private LocalDateTime createdAt;

    public MockInterviewResult() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDomainName() { return domainName; }
    public void setDomainName(String domainName) { this.domainName = domainName; }
    public String getRoundType() { return roundType; }
    public void setRoundType(String roundType) { this.roundType = roundType; }
    public int getTotalScore() { return totalScore; }
    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }
    public String getJsonContent() { return jsonContent; }
    public void setJsonContent(String jsonContent) { this.jsonContent = jsonContent; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    // 🟢 New Getter/Setter
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}