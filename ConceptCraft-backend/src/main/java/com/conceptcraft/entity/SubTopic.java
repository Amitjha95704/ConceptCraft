//package com.conceptcraft.entity;
//
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//
//@Entity
//@Data
//public class SubTopic {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String title;
//    
//    @Column(columnDefinition = "TEXT") 
//    private String content; // The actual educational content (Markdown/HTML)
//
//    @ManyToOne
//    @JoinColumn(name = "topic_id")
//    private Topic topic;
//}

package com.conceptcraft.entity;
import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
public class SubTopic {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title; // "Polymorphism"

    @Column(columnDefinition = "TEXT")
    private String contentJson; // JSON string of definition, code, etc.

    @ManyToOne
    @JoinColumn(name = "topic_id")
    @JsonIgnore
    private Topic topic;
}