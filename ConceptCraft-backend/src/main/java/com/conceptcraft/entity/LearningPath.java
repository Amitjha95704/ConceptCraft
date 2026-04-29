//package com.conceptcraft.entity;
//
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//import com.fasterxml.jackson.annotation.JsonManagedReference;
//
//@Entity
//@Data
//public class LearningPath {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String title;
//    
//    @Column(length = 1000)
//    private String description;
//
//    @OneToMany(mappedBy = "learningPath", cascade = CascadeType.ALL)
//    @JsonManagedReference
//    private List<Module> modules;
//}
//
//package com.conceptcraft.entity;
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//
//@Entity
//@Data
//public class LearningPath {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    @Column(unique = true)
//    private String domain; // "Java Full Stack"
//
//    @OneToMany(mappedBy = "learningPath", cascade = CascadeType.ALL)
//    private List<Module> modules;
//}

package com.conceptcraft.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Entity
@Data
public class LearningPath {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String domain; 

    // --- FIX: Add this field with default value = false ---
    @Column(name = "is_completed")
    private Boolean isCompleted = false;
    // -----------------------------------------------------

    @OneToMany(mappedBy = "learningPath", cascade = CascadeType.ALL)
    private List<Module> modules;
}