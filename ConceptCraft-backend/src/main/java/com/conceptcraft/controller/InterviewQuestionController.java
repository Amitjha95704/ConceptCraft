package com.conceptcraft.controller;

import com.conceptcraft.entity.InterviewQuestion;
import com.conceptcraft.service.DomainInterviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview-questions")
@CrossOrigin(origins = "*")
public class InterviewQuestionController {

    @Autowired
    private DomainInterviewService service;

    // 🔥 MAIN MAGIC ENDPOINT
    // URL: http://localhost:8080/api/interview-questions/generate/Java
    // Yeh call karte hi system khud questions banayega aur save karega.
    @PostMapping("/generate/{topicName}")
    public List<InterviewQuestion> generateQuestions(@PathVariable String topicName) {
        return service.generateAndSaveQuestions(topicName);
    }
}