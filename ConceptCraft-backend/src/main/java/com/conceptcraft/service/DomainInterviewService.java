////package com.conceptcraft.service;
////
////import com.conceptcraft.dto.DomainInterviewDTO;
////import com.conceptcraft.entity.InterviewDomain;
////import com.conceptcraft.entity.InterviewQuestion;
////import com.conceptcraft.repository.InterviewDomainRepository;
////import com.conceptcraft.repository.InterviewQuestionRepository;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.stereotype.Service;
////
////import java.util.HashMap;
////import java.util.List;
////import java.util.Map;
////
////@Service
////public class DomainInterviewService {
////
////    @Autowired
////    private InterviewDomainRepository domainRepository;
////
////    @Autowired
////    private InterviewQuestionRepository questionRepository;
////
////    // Yahan humne GeminiService ko inject kiya hai
////    @Autowired
////    private GeminiService geminiService;
////
////    // 1. Create Domain (Manual Setup)
////    public InterviewDomain createDomain(InterviewDomain domain) {
////        return domainRepository.save(domain);
////    }
////
////    // 2. [NEW FUNCTION] AI se Domain ke liye questions generate karna
////    public void generateQuestionsForDomain(String domainName) {
////        // Step A: Domain dhundo
////        InterviewDomain domain = domainRepository.findByDomainName(domainName);
////        
////        if (domain != null && domain.getCoveredTopics() != null) {
////            // Step B: Domain ke har topic par loop chalao
////            for (String topic : domain.getCoveredTopics()) {
////                
////                System.out.println("Generating AI Questions for Topic: " + topic);
////                
////                // Step C: Gemini API ko call karo (har topic ke liye 5 questions)
////                List<InterviewQuestion> aiQuestions = geminiService.generateQuestions(topic, "Medium", 5);
////                
////                // Step D: Agar questions aaye, toh save kar lo
////                if (aiQuestions != null && !aiQuestions.isEmpty()) {
////                    questionRepository.saveAll(aiQuestions);
////                }
////            }
////        }
////    }
////
////    // 3. Get Full Interview Set (Grouping logic - same as before)
////    public DomainInterviewDTO getDomainQuestions(String domainName) {
////        InterviewDomain domain = domainRepository.findByDomainName(domainName);
////        if (domain == null) return null;
////
////        Map<String, List<InterviewQuestion>> categorizedQuestions = new HashMap<>();
////
////        for (String topic : domain.getCoveredTopics()) {
////            // Ab ye wo questions layega jo AI ne generate karke save kiye hain
////            List<InterviewQuestion> questions = questionRepository.findByTopic(topic);
////            categorizedQuestions.put(topic, questions);
////        }
////
////        return new DomainInterviewDTO(domain.getDomainName(), categorizedQuestions);
////    }
////    
////    public List<InterviewDomain> getAllDomains() {
////        return domainRepository.findAll();
////    }
////}
//package com.conceptcraft.service;
//
//import com.conceptcraft.dto.DomainInterviewDTO;
//import com.conceptcraft.entity.InterviewDomain;
//import com.conceptcraft.entity.InterviewQuestion;
//import com.conceptcraft.entity.Topic;
//import com.conceptcraft.repository.InterviewDomainRepository;
//import com.conceptcraft.repository.InterviewQuestionRepository;
//import com.conceptcraft.repository.TopicRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Map;
//import java.util.stream.Collectors;
//
//@Service
//public class DomainInterviewService {
//
//    @Autowired
//    private InterviewQuestionRepository questionRepository;
//
//    @Autowired
//    private TopicRepository topicRepository;
//    
//    @Autowired
//    private InterviewDomainRepository domainRepository; // Domain data save karne ke liye
//
//    @Autowired
//    private AiService aiService; // AI se baat karne ke liye
//
//    // =================================================================
//    // SECTION 1: DOMAIN CONTROLLER METHODS (Jo Missing The)
//    // =================================================================
//
//    // 1. Create Domain
//    public InterviewDomain createDomain(InterviewDomain domain) {
//        return domainRepository.save(domain);
//    }
//
//    // 2. Get All Domains
//    public List<InterviewDomain> getAllDomains() {
//        return domainRepository.findAll();
//    }
//
//    // 3. Generate Questions for a Full Domain (e.g. "Java Full Stack")
//    // Ye loop chalayega har topic par jo Domain me listed hai
//    public void generateQuestionsForDomain(String domainName) {
//        // 1. Domain dhundo
//        InterviewDomain domain = domainRepository.findByDomainName(domainName);
//        if (domain == null) {
//            throw new RuntimeException("Domain not found: " + domainName);
//        }
//
//        // 2. Us domain ke saare topics par loop chalao (e.g. ["Java", "Spring Boot"])
//        List<String> topicsToCover = domain.getCoveredTopics();
//        
//        if (topicsToCover != null) {
//            for (String topicName : topicsToCover) {
//                // Har topic ke liye AI call karo aur save karo
//                // (Niche wala existing method reuse kar rahe hain)
//                generateAndSaveQuestions(topicName);
//            }
//        }
//    }
//
//    // 4. Get Data for View (DTO Return karega)
//    public DomainInterviewDTO getDomainQuestions(String domainName) {
//        InterviewDomain domain = domainRepository.findByDomainName(domainName);
//        if (domain == null) return null;
//
//        DomainInterviewDTO dto = new DomainInterviewDTO();
//        dto.setDomainName(domain.getDomainName());
//        
//        // Logic: Hum saare questions layenge jo is domain ke topics se match karte hain
//        List<InterviewQuestion> allQuestions = new ArrayList<>();
//        
//        if (domain.getCoveredTopics() != null) {
//            for (String topic : domain.getCoveredTopics()) {
//                // Har topic ke questions dhund ke list me add karo
//                List<InterviewQuestion> qs = questionRepository.findByTopic(topic);
//                allQuestions.addAll(qs);
//            }
//        }
//        
//        // (Optional) Map me convert kar sakte hain agar frontend ko waisa chahiye
//        // Abhi ke liye seedha list return karne ka logic bhi laga sakte hain, 
//        // par agar DTO me Map<String, List<Question>> hai toh convert karna padega.
//        // Assuming DTO has a simple list structure for now:
//        dto.setQuestions(allQuestions); 
//        
//        return dto;
//    }
//
//
//    // =================================================================
//    // SECTION 2: CORE LOGIC (AI & SINGLE TOPIC)
//    // =================================================================
//
//    // 1. Get Questions by Topic (Single Topic Search)
//    public List<InterviewQuestion> getQuestionsByTopic(String keyword) {
//        return questionRepository.findByTopic(keyword);
//    }
//
//    // 2. Generate & Save for One Topic (AI Core Logic)
//    public List<InterviewQuestion> generateAndSaveQuestions(String topicName) {
//        // A. Try finding linked Topic entity (Optional safety check)
//        Topic topicEntity = topicRepository.findByTitle(topicName);
//        
//        // B. AI Service Call
//        List<InterviewQuestion> questions = aiService.fetchQuestionsFromAI(topicName);
//
//        // C. Link & Save
//        for (InterviewQuestion q : questions) {
//            if (topicEntity != null) {
//                q.setTopic(topicEntity); // Link to real Topic table if exists
//            }
//            // Agar Topic entity nahi mili, tab bhi question save ho jayega 
//            // bas relation null rahega, jo chalega kyuki hum Tags se search kar rahe hain.
//        }
//
//        return questionRepository.saveAll(questions);
//    }
//    
// // =================================================================
//    // NEW METHOD: Get Questions by Domain ID (For Sidebar Link)
//    // =================================================================
//    public DomainInterviewDTO getQuestionsByDomainId(Long domainId) {
//        // 1. Domain ID se Domain dhundo
//        InterviewDomain domain = domainRepository.findById(domainId)
//                .orElseThrow(() -> new RuntimeException("Domain not found with ID: " + domainId));
//
//        DomainInterviewDTO dto = new DomainInterviewDTO();
//        dto.setDomainName(domain.getDomainName());
//        
//        List<InterviewQuestion> allQuestions = new ArrayList<>();
//        
//        // 2. Agar Domain ke paas topics hain, to unke questions fetch karo
//        if (domain.getCoveredTopics() != null) {
//            for (String topic : domain.getCoveredTopics()) {
//                // Repository se topic name ke basis par questions laao
//                List<InterviewQuestion> qs = questionRepository.findByTopic(topic);
//                allQuestions.addAll(qs);
//            }
//        }
//        
//        dto.setQuestions(allQuestions); // List set kar di
//        return dto;
//    }
//}

package com.conceptcraft.service;

import com.conceptcraft.dto.DomainInterviewDTO;
import com.conceptcraft.entity.InterviewDomain; // Using 'entity' as per your previous code
import com.conceptcraft.entity.InterviewQuestion;
import com.conceptcraft.entity.Topic;
import com.conceptcraft.repository.InterviewDomainRepository;
import com.conceptcraft.repository.InterviewQuestionRepository;
import com.conceptcraft.repository.TopicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DomainInterviewService {

    @Autowired
    private InterviewQuestionRepository questionRepository;

    @Autowired
    private TopicRepository topicRepository;
    
    @Autowired
    private InterviewDomainRepository domainRepository;

    @Autowired
    private AiService aiService;

    // =================================================================
    // 1. SAVE DOMAIN (Updated for Dashboard Logic)
    // =================================================================
    public InterviewDomain saveDomain(InterviewDomain domain) {
        // Step 1: Check if this domain already exists to prevent duplicates
        // Note: Ensure your Repository has findByDomainName returning InterviewDomain or Optional<InterviewDomain>
        InterviewDomain existing = domainRepository.findByDomainName(domain.getDomainName());
        
        if (existing != null) {
            // If it exists, return the old one (so frontend gets the old ID)
            return existing;
        }
        
        // Step 2: If new, save it to database
        return domainRepository.save(domain);
    }

    // =================================================================
    // 2. GET ALL DOMAINS (For Dashboard "Saved Roadmaps" List)
    // =================================================================
    public List<InterviewDomain> getAllDomains() {
        return domainRepository.findAll();
    }

    // =================================================================
    // 3. GET QUESTIONS BY DOMAIN ID (For Sidebar Link / Interview Prep)
    // =================================================================
    public DomainInterviewDTO getQuestionsByDomainId(Long domainId) {
        // 1. Domain ID se Domain dhundo
        InterviewDomain domain = domainRepository.findById(domainId)
                .orElseThrow(() -> new RuntimeException("Domain not found with ID: " + domainId));

        DomainInterviewDTO dto = new DomainInterviewDTO();
        dto.setDomainName(domain.getDomainName());
        
        List<InterviewQuestion> allQuestions = new ArrayList<>();
        
        // 2. Agar Domain ke paas topics hain, to unke questions fetch karo
        if (domain.getCoveredTopics() != null) {
            for (String topic : domain.getCoveredTopics()) {
                // Repository se topic name ke basis par questions laao
                List<InterviewQuestion> qs = questionRepository.findByTopic(topic);
                if (qs != null) {
                    allQuestions.addAll(qs);
                }
            }
        }
        
        dto.setQuestions(allQuestions);
        return dto;
    }

    // =================================================================
    // SECTION 4: EXISTING HELPER METHODS (Legacy Support)
    // =================================================================

    // Generate Questions for a Full Domain (e.g. "Java Full Stack")
    public void generateQuestionsForDomain(String domainName) {
        InterviewDomain domain = domainRepository.findByDomainName(domainName);
        if (domain == null) {
            throw new RuntimeException("Domain not found: " + domainName);
        }

        List<String> topicsToCover = domain.getCoveredTopics();
        
        if (topicsToCover != null) {
            for (String topicName : topicsToCover) {
                generateAndSaveQuestions(topicName);
            }
        }
    }

    // Get Questions by Topic (Single Topic Search)
    public List<InterviewQuestion> getQuestionsByTopic(String keyword) {
        return questionRepository.findByTopic(keyword);
    }

    // Generate & Save for One Topic (AI Core Logic)
    public List<InterviewQuestion> generateAndSaveQuestions(String topicName) {
        // A. Try finding linked Topic entity
        Topic topicEntity = topicRepository.findByTitle(topicName);
        
        // B. AI Service Call (Assuming AiService has this method from before)
        List<InterviewQuestion> questions = aiService.fetchQuestionsFromAI(topicName);

        // C. Link & Save
        for (InterviewQuestion q : questions) {
            if (topicEntity != null) {
                q.setTopic(topicEntity);
            }
        }

        return questionRepository.saveAll(questions);
    }
}