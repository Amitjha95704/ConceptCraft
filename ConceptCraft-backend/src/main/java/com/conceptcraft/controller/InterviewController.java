package com.conceptcraft.controller;

import com.conceptcraft.entity.MockInterviewResult;
import com.conceptcraft.repository.MockInterviewResultRepository;
import com.conceptcraft.service.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mock-interview")
//@CrossOrigin("*") // Frontend ko allow karne ke liye
public class InterviewController {

    @Autowired
    private AiService aiService;

    @Autowired
    private MockInterviewResultRepository resultRepository;
    // ----------------------------------------------------------------
    // 1. START INTERVIEW (Generate Questions)
    // API: GET /api/mock-interview/start?domain=Java&type=APTITUDE
    // ----------------------------------------------------------------
    @GetMapping("/start")
    public String startRound(@RequestParam String domain, @RequestParam String type) {
        // AI Service ko call karke questions laao
        return aiService.generateMockInterviewQuestions(domain, type);
    }

    // ----------------------------------------------------------------
    // 2. SUBMIT ANSWER (Get Feedback)
    // API: POST /api/mock-interview/submit-answer
    // Payload: { "question": "...", "userAnswer": "...", "type": "DSA" }
    // ----------------------------------------------------------------
    @PostMapping("/submit-answer")
    public String submitAnswer(@RequestBody Map<String, String> payload) {
        String question = payload.get("question");
        String userAnswer = payload.get("userAnswer");
        String type = payload.get("type");
        
        // AI se check karwao
        return aiService.evaluateAnswer(question, userAnswer, type);
    }
    
 // =================================================================
    // 🟢 NEW: SAVE RESULT (Exam Khatam hone par call hoga)
    // =================================================================
//    @PostMapping("/save-result")
//    public MockInterviewResult saveResult(@RequestBody MockInterviewResult result) {
//        return resultRepository.save(result);
//    }
//
//    // =================================================================
//    // 🟢 NEW: GET HISTORY (Hub page par list dikhane ke liye)
//    // =================================================================
//    @GetMapping("/history/{domain}")
//    public List<MockInterviewResult> getHistory(@PathVariable String domain) {
//        return resultRepository.findByDomainNameOrderByCreatedAtDesc(domain);
//    }
    
 // 1. SAVE RESULT (Same as before, bas ab payload me userId aayega)
    @PostMapping("/save-result")
    public MockInterviewResult saveResult(@RequestBody MockInterviewResult result) {
        return resultRepository.save(result);
    }

    // 2. 🔴 UPDATED: GET HISTORY BY USER ID
    // URL ab change ho gaya hai: /history/{userId}/{domain}
    @GetMapping("/history/{userId}/{domain}")
    public List<MockInterviewResult> getHistory(@PathVariable Long userId, @PathVariable String domain) {
        return resultRepository.findByUserIdAndDomainNameOrderByCreatedAtDesc(userId, domain);
    }
}