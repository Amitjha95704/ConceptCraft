//package com.conceptcraft.entity;
//
//import jakarta.persistence.*;
//import lombok.Data;
//import com.fasterxml.jackson.annotation.JsonBackReference;
//
//@Entity
//@Data
//public class InterviewQuestion {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String question;
//    
//    @Column(columnDefinition = "TEXT")
//    private String answer;
//
//    @ManyToOne
//    @JoinColumn(name = "topic_id")
//    @JsonBackReference
//    private Topic topic;
//    
//}

package com.conceptcraft.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.util.List;

@Entity
@Data // Lombok handles Getters, Setters, toString
@Table(name = "interview_question") // Explicit table name ensures safety
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // --- EXISTING FIELDS (DO NOT CHANGE) ---
    // Keeping this name 'question' is crucial for your existing app
    private String question; 
    
    @Column(columnDefinition = "TEXT")
    private String answer;

    // Existing relationship: Links a question to a specific Course Module/Topic
    @ManyToOne
    @JoinColumn(name = "topic_id")
    @JsonBackReference
    private Topic topic; 
    
    // --- NEW FIELDS FOR AI & INTERVIEW DOMAIN MODULE ---

    // 1. Difficulty Level (Easy, Medium, Hard)
    private String difficulty;

    // 2. Companies (e.g. TCS, Wipro, Google)
    // AI will fill this list.
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "question_companies", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "company_name")
    private List<String> askedByCompanies;

    // 3. AI Tags / Related Keywords (e.g. "String Pool", "Memory Management")
    // We use a different name 'aiTags' to avoid confusion with your main 'Topic' entity.
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "question_ai_tags", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "tag_name")
    private List<String> aiTags;

}