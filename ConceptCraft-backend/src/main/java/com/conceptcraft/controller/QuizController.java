package com.conceptcraft.controller;

import com.conceptcraft.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:3000")
public class QuizController {

    @Autowired
    private QuizService quizService;

    // Endpoint: POST /api/quiz/generate
    // Body: { "topic": "Java Interfaces" }
    @PostMapping("/generate")
    public ResponseEntity<String> generateQuiz(@RequestBody Map<String, String> payload) {
        String topicName = payload.get("topic");
        
        if (topicName == null || topicName.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Topic name is required");
        }

        String aiResponse = quizService.generateQuizForTopic(topicName);
        return ResponseEntity.ok(aiResponse);
    }
}