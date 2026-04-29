//
////package com.conceptcraft.entity;
////
////import jakarta.persistence.*;
////import lombok.Data;
////import java.util.List;
////
////@Entity
////@Data
////public class Module {
////    
////    @Id
////    @GeneratedValue(strategy = GenerationType.IDENTITY)
////    private Long id;
////
////    private String title;       // e.g., "Spring Boot Basics"
////    
////    // Helps order the modules (1, 2, 3...) in the UI
////    private int sequenceOrder;  
////
////    // Relationship: Many Modules belong to One Learning Path
////    @ManyToOne
////    @JoinColumn(name = "learning_path_id")
////    private LearningPath learningPath;
////
////    // Relationship: One Module has Many Topics
////    @OneToMany(mappedBy = "module", cascade = CascadeType.ALL)
////    private List<Topic> topics;
////}
//
//package com.conceptcraft.entity;
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//
//@Entity
//@Data
//public class Module {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//    private String title;
//
//    @ManyToOne
//    @JoinColumn(name = "learning_path_id")
//    private LearningPath learningPath;
//
//    @OneToMany(mappedBy = "module", cascade = CascadeType.ALL)
//    private List<Topic> topics;
//}

package com.conceptcraft.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
public class Module {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;

    // --- ADD THIS FIELD ---
    @Column(name = "sequence_order")
    private Integer sequenceOrder; 
    // ----------------------

    @ManyToOne
    @JoinColumn(name = "learning_path_id")
    @JsonIgnore
    private LearningPath learningPath;

    @OneToMany(mappedBy = "module", cascade = CascadeType.ALL)
    private List<Topic> topics;
}