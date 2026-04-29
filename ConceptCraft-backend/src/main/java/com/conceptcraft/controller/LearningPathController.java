//package com.conceptcraft.controller;
//
//import com.conceptcraft.entity.LearningPath;
//import com.conceptcraft.service.ContentService;
//import com.conceptcraft.exception.ResourceNotFoundException;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/paths")
//@CrossOrigin(origins = "http://localhost:3000") 
//public class LearningPathController {
//
//    @Autowired
//    private ContentService contentService;
//
//    // 1. Get All Paths (e.g., for the Home Page cards)
//    @GetMapping
//    public ResponseEntity<List<LearningPath>> getAllPaths() {
//        List<LearningPath> paths = contentService.getAllLearningPaths();
//        return ResponseEntity.ok(paths);
//    }
//
//    // 2. Get Specific Path by ID (e.g., when user clicks "Start Learning")
//    @GetMapping("/{id}")
//    public ResponseEntity<LearningPath> getPathById(@PathVariable Long id) {
//        LearningPath path = contentService.getLearningPathById(id);
//        return ResponseEntity.ok(path);
//    }
//}

package com.conceptcraft.controller;

import com.conceptcraft.entity.LearningPath;
import com.conceptcraft.repository.LearningPathRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/paths") // Frontend URL: http://localhost:8080/api/paths
@CrossOrigin(origins = "http://localhost:3000") // React ko allow karne ke liye
public class LearningPathController {

    @Autowired
    private LearningPathRepository learningPathRepository;

    // 1. Get All Saved Paths (Dashboard par list dikhane ke liye)
    @GetMapping
    public ResponseEntity<List<LearningPath>> getAllPaths() {
        List<LearningPath> paths = learningPathRepository.findAll();
        return ResponseEntity.ok(paths);
    }

    // 2. Get Specific Path by ID (Sidebar load karne ke liye agar direct click kiya)
    @GetMapping("/{id}")
    public ResponseEntity<LearningPath> getPathById(@PathVariable Long id) {
        return learningPathRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}