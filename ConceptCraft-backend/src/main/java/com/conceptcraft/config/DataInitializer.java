////package com.conceptcraft.component;
////
////import com.conceptcraft.entity.*;
////import com.conceptcraft.entity.Module;
////import com.conceptcraft.repository.LearningPathRepository;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.boot.CommandLineRunner;
////import org.springframework.stereotype.Component;
////import java.util.List;
////import java.util.ArrayList;
////
////@Component
////public class DataInitializer implements CommandLineRunner {
////
////    @Autowired
////    private LearningPathRepository repository;
////
////    @Override
////    public void run(String... args) throws Exception {
////        // Check if data exists
////        if (repository.count() > 0) return;
////
////        // 1. Create Course
////        LearningPath javaCourse = new LearningPath();
////        javaCourse.setTitle("Full Stack Java Developer");
////        javaCourse.setDescription("Master Core Java, Spring Boot, and React.");
////
////        // 2. Create Module (Core Java)
////        Module coreJava = new Module();
////        coreJava.setTitle("Core Java");
////        coreJava.setLearningPath(javaCourse);
////
////        // 3. Create Topic (Collections)
////        Topic collections = new Topic();
////        collections.setTitle("HashMap Internal Working");
////        collections.setModule(coreJava);
////        collections.setDefinition("HashMap is a data structure that stores Key-Value pairs. It uses Hashing to compute an index.");
////        collections.setInternalWorking("It uses an array of buckets. \nStep 1: Calculate HashCode of Key.\nStep 2: Calculate Index.\nStep 3: Handle Collision using LinkedList (or Tree).");
////        collections.setCodeSnippet("Map<String, Integer> map = new HashMap<>();\nmap.put(\"Rahul\", 101);");
////
////        // 4. Create Interview Questions
////        InterviewQuestion q1 = new InterviewQuestion();
////        q1.setQuestion("What happens if two keys have same hashcode?");
////        q1.setAnswer("Collision occurs. Java handles it using LinkedList in the bucket.");
////        q1.setTopic(collections);
////
////        // Link everything
////        collections.setInterviewQuestions(List.of(q1));
////        coreJava.setTopics(List.of(collections));
////        javaCourse.setModules(List.of(coreJava));
////
////        // Save to DB
////        repository.save(javaCourse);
////        
////        System.out.println("✅ Dummy Data Inserted into Database!");
////    }
////}
//
//package com.conceptcraft.config;
//
//import com.conceptcraft.entity.*;
//import com.conceptcraft.entity.Module;
//import com.conceptcraft.repository.*;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.stereotype.Component;
//
//import java.util.ArrayList;
//import java.util.Arrays;
//import java.util.List;
//
////@Component
//public class DataInitializer implements CommandLineRunner {
//
//    @Autowired
//    private LearningPathRepository pathRepo;
//
//    @Autowired
//    private ModuleRepository moduleRepo;
//
//    @Autowired
//    private TopicRepository topicRepo;
//
//    @Override
//    public void run(String... args) throws Exception {
//        // Only load data if the database is empty
//        if (pathRepo.count() == 0) {
//            
//            System.out.println("... Loading Sample Data ...");
//
//            // 1. Create a Learning Path
//            LearningPath javaPath = new LearningPath();
//            javaPath.setTitle("Java Backend Developer");
//            javaPath.setDescription("Master Java, Spring Boot, and Microservices.");
//            pathRepo.save(javaPath);
//
//            // 2. Create a Module
//            Module springModule = new Module();
//            springModule.setTitle("Spring Boot Basics");
//            springModule.setSequenceOrder(1);
//            springModule.setLearningPath(javaPath);
//            moduleRepo.save(springModule);
//
//            // 3. Create a Topic
//            Topic topic = new Topic();
//            topic.setTitle("Dependency Injection");
//            topic.setCompleted(false);
//            topic.setModule(springModule);
//            topicRepo.save(topic); // Saving the topic first to get an ID
//
//            // 4. Create SubTopics (Content)
//            SubTopic sub1 = new SubTopic();
//            sub1.setTitle("What is IoC?");
//            sub1.setContent("Inversion of Control is a principle where...");
//            sub1.setTopic(topic);
//            
//            SubTopic sub2 = new SubTopic();
//            sub2.setTitle("Constructor Injection");
//            sub2.setContent("This is the recommended way to inject dependencies...");
//            sub2.setTopic(topic);
//            
//            // 5. Create Interview Questions
//            InterviewQuestion q1 = new InterviewQuestion();
//            q1.setQuestion("What is the difference between @Component and @Service?");
//            q1.setAnswer("@Service is a specialization of @Component...");
//            q1.setTopic(topic);
//
//            // Add lists to topic (Standard JPA relationship management)
//            topic.setSubTopics(Arrays.asList(sub1, sub2));
//            topic.setInterviewQuestions(Arrays.asList(q1));
//            
//            // Save topic again to update the children relationships
//            topicRepo.save(topic);
//
//            System.out.println("... Sample Data Loaded Successfully! ...");
//        }
//    }
//}