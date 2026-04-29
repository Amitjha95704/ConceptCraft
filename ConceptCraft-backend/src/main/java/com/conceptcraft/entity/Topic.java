////package com.conceptcraft.entity;
////
////import jakarta.persistence.*;
////import lombok.Data;
////import java.util.List;
////import com.fasterxml.jackson.annotation.JsonBackReference;
////import com.fasterxml.jackson.annotation.JsonManagedReference;
////
////@Entity
////@Data
////public class Topic {
////    @Id
////    @GeneratedValue(strategy = GenerationType.IDENTITY)
////    private Long id;
////
////    private String title;
////
////    @ManyToOne
////    @JoinColumn(name = "module_id")
////    @JsonBackReference
////    private Module module;
////
////    @Column(columnDefinition = "TEXT")
////    private String definition;
////
////    @Column(columnDefinition = "TEXT")
////    private String internalWorking;
////
////    @Column(columnDefinition = "TEXT")
////    private String codeSnippet;
////
////    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL)
////    @JsonManagedReference
////    private List<InterviewQuestion> interviewQuestions;
////}
//
//
//package com.conceptcraft.entity;
//
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//
//@Entity
//@Data
//public class Topic {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    private String title;
//    
//    // This field generates the method: topic.isCompleted()
//    private boolean isCompleted;
//
//    @ManyToOne
//    @JoinColumn(name = "module_id")
//    private Module module;
//
//    // This field generates the method: topic.getSubTopics()
//    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL)
//    private List<SubTopic> subTopics;
//
//    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL)
//    private List<InterviewQuestion> interviewQuestions;
//}

//package com.conceptcraft.entity;
//import jakarta.persistence.*;
//import lombok.Data;
//import java.util.List;
//
//@Entity
//@Data
//public class Topic {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//    private String title;
//
//    @ManyToOne
//    @JoinColumn(name = "module_id")
//    private Module module;
//
//    // Yahan change hai: Topics ke andar ab SubTopics honge
//    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL)
//    private List<SubTopic> subTopics;
//}

package com.conceptcraft.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
public class Topic {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;

//    // --- FIX: Add this field with default value = false ---
//    @Column(name = "is_completed")
//    private boolean isCompleted = false; 
    // -----------------------------------------------------

    @Column(columnDefinition = "TEXT")
    private String contentJson;
    
    @ManyToOne
    @JoinColumn(name = "module_id")
    @JsonIgnore
    private Module module;

    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL)
    private List<SubTopic> subTopics;
}