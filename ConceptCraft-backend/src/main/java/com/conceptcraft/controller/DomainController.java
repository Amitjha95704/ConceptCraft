////package com.conceptcraft.controller;
////
////import com.conceptcraft.dto.DomainInterviewDTO;
////import com.conceptcraft.entity.InterviewDomain;
////import com.conceptcraft.service.DomainInterviewService;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.web.bind.annotation.*;
////
////import java.util.List;
////
////@RestController
////@RequestMapping("/api/domain-interview")
////@CrossOrigin("*") // Frontend (React/Angular) ko allow karne ke liye
////public class DomainController {
////
////    @Autowired
////    private DomainInterviewService service;
////
////    // ----------------------------------------------------------------
////    // 1. ADMIN: Domain Create karne ke liye
////    // Body: { "domainName": "Java Full Stack", "coveredTopics": ["Java", "Spring Boot"] }
////    // ----------------------------------------------------------------
////    @PostMapping("/create")
////    public InterviewDomain createDomain(@RequestBody InterviewDomain domain) {
////        return service.createDomain(domain);
////    }
////
////    // ----------------------------------------------------------------
////    // 2. USER: Saare Domains ki list dekhne ke liye (Dropdown/Cards ke liye)
////    // ----------------------------------------------------------------
////    @GetMapping("/all")
////    public List<InterviewDomain> getAllDomains() {
////        return service.getAllDomains();
////    }
////
////    // ----------------------------------------------------------------
////    // 3. USER: Specific Domain ke Questions dekhne ke liye
////    // Isme data Topic-wise group hoke aayega
////    // URL: /api/domain-interview/get/Java Full Stack Developer
////    // ----------------------------------------------------------------
////    @GetMapping("/get/{domainName}")
////    public DomainInterviewDTO getQuestionsByDomain(@PathVariable String domainName) {
////        return service.getDomainQuestions(domainName);
////    }
////
////    // ----------------------------------------------------------------
////    // 4. ADMIN/SYSTEM: AI se Questions Generate karwane ke liye
////    // URL: /api/domain-interview/generate-content?domainName=Java Full Stack Developer
////    // Yeh background mein Gemini API call karega aur DB bhar dega
////    // ----------------------------------------------------------------
////    @PostMapping("/generate-content")
////    public String generateContentForDomain(@RequestParam String domainName) {
////        service.generateQuestionsForDomain(domainName);
////        return "AI generation process started successfully for domain: " + domainName;
////    }
////    
////    @GetMapping("/get-by-id/{id}")
////    public DomainInterviewDTO getQuestionsById(@PathVariable Long id) {
////        return service.getQuestionsByDomainId(id);
////    }
////}
//
//package com.conceptcraft.controller;
//
//import com.conceptcraft.dto.DomainInterviewDTO;
//import com.conceptcraft.entity.InterviewDomain; // Ensure this matches your Entity package
//import com.conceptcraft.service.DomainInterviewService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/domain-interview") // Base URL for all these endpoints
////@CrossOrigin("*") // Allow Frontend to access this
//public class DomainController {
//
//    @Autowired
//    private DomainInterviewService service;
//
//    // =================================================================
//    // 1. SAVE DOMAIN (Called from Dashboard Search)
//    // URL: POST /api/domain-interview/create
//    // =================================================================
//    @PostMapping("/create")
//    public InterviewDomain createDomain(@RequestBody InterviewDomain domain) {
//        // Calls the new logic that checks for duplicates first
//        return service.saveDomain(domain);
//    }
//
//    // =================================================================
//    // 2. GET ALL DOMAINS (Called to show Dashboard Cards)
//    // URL: GET /api/domain-interview/all
//    // =================================================================
//    @GetMapping("/all")
//    public List<InterviewDomain> getAllDomains() {
//        return service.getAllDomains();
//    }
//
//    // =================================================================
//    // 3. GET QUESTIONS BY ID (Called from Sidebar "Interview Prep" button)
//    // URL: GET /api/domain-interview/get-by-id/{id}
//    // =================================================================
//    @GetMapping("/get-by-id/{id}")
//    public DomainInterviewDTO getQuestionsById(@PathVariable Long id) {
//        return service.getQuestionsByDomainId(id);
//    }
//
//    // =================================================================
//    // 4. (Optional) GENERATE FOR TOPIC
//    // Only needed if you have a manual "Generate" button for specific topics
//    // =================================================================
//    @PostMapping("/generate/{topicName}")
//    public String generateForTopic(@PathVariable String topicName) {
//        service.generateAndSaveQuestions(topicName);
//        return "Questions generated for topic: " + topicName;
//    }
//}

package com.conceptcraft.controller;

import com.conceptcraft.dto.DomainInterviewDTO;
import com.conceptcraft.entity.InterviewDomain;
import com.conceptcraft.repository.InterviewDomainRepository;
import com.conceptcraft.service.DomainInterviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/domain-interview")
public class DomainController {

    @Autowired
    private DomainInterviewService service;
    
    @Autowired
    private InterviewDomainRepository domainRepository; // Direct Repo use kar rahe hain simplicity ke liye

    // 🔴 UPDATED: Save with User ID
//    @PostMapping("/create")
//    public InterviewDomain createDomain(@RequestBody InterviewDomain domain) {
//        // Check if domain exists FOR THIS USER
//        // (Logic thoda simple rakh rahe hain: Naya create karega agar user alag hai)
//        return domainRepository.save(domain);
//    }

    @PostMapping("/create")
    public InterviewDomain createDomain(@RequestBody InterviewDomain domain) {
        // Ye method domain.userId ko database me save karega
        return domainRepository.save(domain);
    }
    
//    // 🔴 UPDATED: Get ONLY User's Domains
//    @GetMapping("/my-domains/{userId}")
//    public List<InterviewDomain> getUserDomains(@PathVariable Long userId) {
//        return domainRepository.findByUserId(userId);
//    }
 // ❌ GALAT CODE (Agar ye hai to hata dein):
    // return domainRepository.findAll(); 

    // ✅ SAHI CODE (Ye hona chahiye):
    @GetMapping("/my-domains/{userId}")
    public List<InterviewDomain> getUserDomains(@PathVariable Long userId) {
        // Sirf wahi data laao jiska userId match kare
        return domainRepository.findByUserId(userId);
    }

    // Existing ID wala method same rahega
    @GetMapping("/get-by-id/{id}")
    public DomainInterviewDTO getQuestionsById(@PathVariable Long id) {
        return service.getQuestionsByDomainId(id);
    }
}