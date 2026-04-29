////////
////////
////////package com.conceptcraft.controller;
////////
////////import com.conceptcraft.entity.LearningPath;
////////import com.conceptcraft.entity.SubTopic;
////////import com.conceptcraft.service.AiLearningService;
////////import org.springframework.beans.factory.annotation.Autowired;
////////import org.springframework.http.ResponseEntity;
////////import org.springframework.web.bind.annotation.*;
////////
////////import java.util.List;
////////import java.util.Map;
////////
////////@RestController
////////@RequestMapping("/api/ai-learning") // Base URL
////////@CrossOrigin(origins = "http://localhost:3000") // Frontend permission
////////public class AiLearningController {
////////
////////    @Autowired
////////    private AiLearningService aiService;
////////
////////    /**
////////     * 1. SEARCH ROADMAP
////////     * Frontend sends: { "domain": "Java Full Stack" }
////////     * URL: POST /api/ai-learning/roadmap
////////     */
////////    @PostMapping("/roadmap")
////////    public ResponseEntity<LearningPath> getRoadmap(@RequestBody Map<String, String> payload) {
////////        String domain = payload.get("domain");
////////        // Service check karega DB mein hai ya nahi, nahi to AI se banayega
////////        return ResponseEntity.ok(aiService.getOrGenerateRoadmap(domain));
////////    }
////////
////////    /**
////////     * 2. EXPAND TOPIC (Get Sub-Topics)
////////     * Frontend sends: topicId (e.g., 5 for "OOPs")
////////     * URL: GET /api/ai-learning/topic/5/expand
////////     */
////////    @GetMapping("/topic/{id}/expand")
////////    public ResponseEntity<List<SubTopic>> expandTopic(@PathVariable Long id) {
////////        // Service check karega agar subtopics hain, warna AI se list mangwayega
////////        return ResponseEntity.ok(aiService.getSubTopics(id));
////////    }
////////
////////    /**
////////     * 3. GET CONTENT (Deep Dive)
////////     * Frontend sends: subTopicId (e.g., 10 for "Polymorphism")
////////     * URL: GET /api/ai-learning/subtopic/10/content
////////     */
////////    @GetMapping("/subtopic/{id}/content")
////////    public ResponseEntity<SubTopic> getContent(@PathVariable Long id) {
////////        // Service check karega contentJson hai ya nahi, warna AI se detail mangwayega
////////        return ResponseEntity.ok(aiService.getContent(id));
////////    }
////////}
////////
////////package com.conceptcraft.controller;
////////
////////import com.conceptcraft.entity.LearningPath;
////////import com.conceptcraft.entity.SubTopic;
////////import com.conceptcraft.service.AiLearningService;
////////import org.springframework.beans.factory.annotation.Autowired;
////////import org.springframework.http.ResponseEntity;
////////import org.springframework.web.bind.annotation.*;
////////
////////import java.util.List;
////////import java.util.Map;
////////
////////@RestController
////////@RequestMapping("/api/ai-learning") // Base URL
////////@CrossOrigin(origins = "http://localhost:3000") // Allow React Frontend
////////public class AiLearningController {
////////
////////    @Autowired
////////    private AiLearningService aiService;
////////
////////    /**
////////     * 1. SEARCH ROADMAP
////////     * Frontend sends: { "domain": "Java Full Stack" }
////////     * URL: POST /api/ai-learning/roadmap
////////     */
////////    @PostMapping("/roadmap")
////////    public ResponseEntity<LearningPath> getRoadmap(@RequestBody Map<String, String> payload) {
////////        String domain = payload.get("domain");
////////        return ResponseEntity.ok(aiService.getOrGenerateRoadmap(domain));
////////    }
////////
////////    /**
////////     * 2. EXPAND TOPIC (Get Sub-Topics)
////////     * Frontend sends: topicId (e.g., 5 for "OOPs")
////////     * URL: GET /api/ai-learning/topic/5/expand
////////     */
////////    @GetMapping("/topic/{id}/expand")
////////    public ResponseEntity<List<SubTopic>> expandTopic(@PathVariable Long id) {
////////        return ResponseEntity.ok(aiService.getSubTopics(id));
////////    }
////////
////////    /**
////////     * 3. GET CONTENT (Deep Dive)
////////     * Frontend sends: subTopicId (e.g., 10 for "Polymorphism")
////////     * URL: GET /api/ai-learning/subtopic/10/content
////////     */
////////    @GetMapping("/subtopic/{id}/content")
////////    public ResponseEntity<SubTopic> getContent(@PathVariable Long id) {
////////        return ResponseEntity.ok(aiService.getContent(id));
////////    }
////////
////////    /**
////////     * 4. CLEAR CONTENT (For Retry / Delete Error)
////////     * Frontend calls this when user clicks "Delete & Retry"
////////     * URL: DELETE /api/ai-learning/subtopic/10/clear
////////     */
////////    @DeleteMapping("/subtopic/{id}/clear")
////////    public ResponseEntity<?> clearContent(@PathVariable Long id) {
////////        aiService.clearSubTopicContent(id);
////////        return ResponseEntity.ok().build();
////////    }
////////    
//////// // 5. GET ALL SAVED ROADMAPS
////////    // URL: GET /api/ai-learning/all-paths
////////    @GetMapping("/all-paths")
////////    public ResponseEntity<List<LearningPath>> getAllPaths() {
////////        return ResponseEntity.ok(aiService.getAllSavedPaths());
////////    }
////////    
////////    /**
////////     * 6. GENERATE VIDEO LECTURE SCRIPT
////////     * Frontend sends: { "moduleName": "Introduction", "topics": ["Java Basics", "Variables"] }
////////     * URL: POST /api/ai-learning/explain-module
////////     */
////////    @PostMapping("/explain-module")
////////    public ResponseEntity<String> explainModule(@RequestBody Map<String, Object> payload) {
////////        String moduleName = (String) payload.get("moduleName");
////////        List<String> topics = (List<String>) payload.get("topics");
////////
////////        // Service ko call karke script maango
////////        String script = aiService.generateLectureScript(moduleName, topics);
////////        
////////        // JSON format me return karne ki zaroorat nahi hai kyunki frontend text expect kar raha hai
////////        // Agar frontend JSON expect kar raha hai to Map return karein, 
////////        // par aapke current code ke hisab se String kaafi hai.
////////        return ResponseEntity.ok(script);
////////    }
////////}
//////
//////package com.conceptcraft.controller;
//////
//////import com.conceptcraft.entity.LearningPath;
//////import com.conceptcraft.entity.SubTopic;
//////import com.conceptcraft.service.AiLearningService;
//////import org.springframework.beans.factory.annotation.Autowired;
//////import org.springframework.http.ResponseEntity;
//////import org.springframework.web.bind.annotation.*;
//////
//////import java.util.List;
//////import java.util.Map;
//////
//////@RestController
//////@RequestMapping("/api/ai-learning")
//////@CrossOrigin(origins = "http://localhost:3000")
//////public class AiLearningController {
//////
//////    @Autowired
//////    private AiLearningService aiService;
//////
//////    // =====================================================
//////    // 1. SEARCH / GENERATE ROADMAP
//////    // =====================================================
//////    @PostMapping("/roadmap")
//////    public ResponseEntity<LearningPath> getRoadmap(
//////            @RequestBody Map<String, String> payload) {
//////
//////        String domain = payload.get("domain");
//////        return ResponseEntity.ok(
//////                aiService.getOrGenerateRoadmap(domain)
//////        );
//////    }
//////
//////    // =====================================================
//////    // 2. EXPAND TOPIC → GET SUBTOPICS (TEXT ONLY)
//////    // =====================================================
//////    @GetMapping("/topic/{id}/expand")
//////    public ResponseEntity<List<SubTopic>> expandTopic(
//////            @PathVariable Long id) {
//////
//////        return ResponseEntity.ok(
//////                aiService.getSubTopics(id)
//////        );
//////    }
//////
//////    // =====================================================
//////    // 3. GET SUBTOPIC CONTENT (TEXT NOTES)
//////    // =====================================================
//////    @GetMapping("/subtopic/{id}/content")
//////    public ResponseEntity<SubTopic> getSubTopicContent(
//////            @PathVariable Long id) {
//////
//////        return ResponseEntity.ok(
//////                aiService.getContent(id)
//////        );
//////    }
//////
//////    // =====================================================
//////    // 4. CLEAR SUBTOPIC CONTENT (RETRY)
//////    // =====================================================
//////    @DeleteMapping("/subtopic/{id}/clear")
//////    public ResponseEntity<Void> clearSubTopicContent(
//////            @PathVariable Long id) {
//////
//////        aiService.clearSubTopicContent(id);
//////        return ResponseEntity.ok().build();
//////    }
//////
//////    // =====================================================
//////    // 5. GET ALL SAVED ROADMAPS (DASHBOARD)
//////    // =====================================================
//////    @GetMapping("/all-paths")
//////    public ResponseEntity<List<LearningPath>> getAllPaths() {
//////        return ResponseEntity.ok(
//////                aiService.getAllSavedPaths()
//////        );
//////    }
//////
//////    // =====================================================
//////    // 6. 🎥 MODULE AUDIO / VIDEO EXPLANATION (FAST)
//////    // =====================================================
//////    @PostMapping("/explain-module")
//////    public ResponseEntity<String> explainModule(
//////            @RequestBody Map<String, Object> payload) {
//////
//////        String moduleName = (String) payload.get("moduleName");
//////        @SuppressWarnings("unchecked")
//////        List<String> topics = (List<String>) payload.get("topics");
//////
//////        return ResponseEntity.ok(
//////                aiService.explainModule(moduleName, topics)
//////        );
//////    }
//////
//////    // =====================================================
//////    // 7. 🎧 TOPIC AUDIO EXPLANATION (WITH EXAMPLE)
//////    // =====================================================
//////    @PostMapping("/explain-topic")
//////    public ResponseEntity<String> explainTopic(
//////            @RequestBody Map<String, String> payload) {
//////
//////        String moduleName = payload.get("moduleName");
//////        String topicName = payload.get("topicName");
//////
//////        return ResponseEntity.ok(
//////                aiService.explainTopic(moduleName, topicName)
//////        );
//////    }
//////}
////
////package com.conceptcraft.controller;
////
////import com.conceptcraft.entity.LearningPath;
////import com.conceptcraft.entity.SubTopic;
////import com.conceptcraft.service.AiLearningService;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.http.ResponseEntity;
////import org.springframework.web.bind.annotation.*;
////
////import java.util.List;
////import java.util.Map;
////
////@RestController
////@RequestMapping("/api/ai-learning")
////@CrossOrigin(origins = "http://localhost:3000")
////public class AiLearningController {
////
////    @Autowired
////    private AiLearningService aiService;
////
////    // =====================================================
////    // 1. ROADMAP
////    // =====================================================
////    @PostMapping("/roadmap")
////    public ResponseEntity<LearningPath> getRoadmap(
////            @RequestBody Map<String, String> payload) {
////
////        return ResponseEntity.ok(
////                aiService.getOrGenerateRoadmap(payload.get("domain"))
////        );
////    }
////
////    // =====================================================
////    // 2. EXPAND TOPIC
////    // =====================================================
////    @GetMapping("/topic/{id}/expand")
////    public ResponseEntity<List<SubTopic>> expandTopic(@PathVariable Long id) {
////        return ResponseEntity.ok(aiService.getSubTopics(id));
////    }
////
////    // =====================================================
////    // 3. SUBTOPIC CONTENT
////    // =====================================================
////    @GetMapping("/subtopic/{id}/content")
////    public ResponseEntity<SubTopic> getSubTopicContent(@PathVariable Long id) {
////        return ResponseEntity.ok(aiService.getContent(id));
////    }
////
////    // =====================================================
////    // 4. CLEAR CONTENT
////    // =====================================================
////    @DeleteMapping("/subtopic/{id}/clear")
////    public ResponseEntity<Void> clearSubTopicContent(@PathVariable Long id) {
////        aiService.clearSubTopicContent(id);
////        return ResponseEntity.ok().build();
////    }
////
////    // =====================================================
////    // 5. ALL SAVED PATHS
////    // =====================================================
////    @GetMapping("/all-paths")
////    public ResponseEntity<List<LearningPath>> getAllPaths() {
////        return ResponseEntity.ok(aiService.getAllSavedPaths());
////    }
////
////    // =====================================================
////    // 6. 🎥 MODULE WATCH
////    // =====================================================
////    @PostMapping("/explain-module")
////    public ResponseEntity<String> explainModule(
////            @RequestBody Map<String, Object> payload) {
////
////        String moduleName = (String) payload.get("moduleName");
////        @SuppressWarnings("unchecked")
////        List<String> topics = (List<String>) payload.get("topics");
////
////        return ResponseEntity.ok(
////                aiService.explainModule(moduleName, topics)
////        );
////    }
////
////    // =====================================================
////    // 7. 🎧 TOPIC WATCH
////    // =====================================================
////    @PostMapping("/explain-topic")
////    public ResponseEntity<String> explainTopic(
////            @RequestBody Map<String, String> payload) {
////
////        return ResponseEntity.ok(
////                aiService.explainTopic(
////                        payload.get("moduleName"),
////                        payload.get("topicName")
////                )
////        );
////    }
////}
////
//
//package com.conceptcraft.controller;
//
//import com.conceptcraft.entity.LearningPath;
//import com.conceptcraft.entity.SubTopic;
//import com.conceptcraft.service.AiLearningService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.*;
//
//@RestController
//@RequestMapping("/api/ai-learning")
//@CrossOrigin(origins = "http://localhost:3000")
//public class AiLearningController {
//
//    @Autowired
//    private AiLearningService aiService;
//
//    @PostMapping("/roadmap")
//    public ResponseEntity<LearningPath> getRoadmap(@RequestBody Map<String, String> payload) {
//        return ResponseEntity.ok(
//                aiService.getOrGenerateRoadmap(payload.get("domain"))
//        );
//    }
//
//    @GetMapping("/topic/{id}/expand")
//    public ResponseEntity<List<SubTopic>> expandTopic(@PathVariable Long id) {
//        return ResponseEntity.ok(aiService.getSubTopics(id));
//    }
//
//    @GetMapping("/subtopic/{id}/content")
//    public ResponseEntity<SubTopic> getContent(@PathVariable Long id) {
//        return ResponseEntity.ok(aiService.getContent(id));
//    }
//
//    @DeleteMapping("/subtopic/{id}/clear")
//    public ResponseEntity<Void> clear(@PathVariable Long id) {
//        aiService.clearSubTopicContent(id);
//        return ResponseEntity.ok().build();
//    }
//
//    @GetMapping("/all-paths")
//    public ResponseEntity<List<LearningPath>> allPaths() {
//        return ResponseEntity.ok(aiService.getAllSavedPaths());
//    }
//
//    @PostMapping("/explain-module")
//    public ResponseEntity<String> explainModule(@RequestBody Map<String, Object> payload) {
//        return ResponseEntity.ok(
//                aiService.explainModule(
//                        (String) payload.get("moduleName"),
//                        (List<String>) payload.get("topics")
//                )
//        );
//    }
//
//    @PostMapping("/explain-topic")
//    public ResponseEntity<String> explainTopic(@RequestBody Map<String, String> payload) {
//        return ResponseEntity.ok(
//                aiService.explainTopic(
//                        payload.get("moduleName"),
//                        payload.get("topicName")
//                )
//        );
//    }
//}
//

package com.conceptcraft.controller;

import com.conceptcraft.entity.LearningPath;
import com.conceptcraft.entity.Topic;
//import com.conceptcraft.service.AiLearningService;
import com.conceptcraft.service.AiLearningService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai-learning")
@CrossOrigin(origins = "http://localhost:3000")
public class AiLearningController {

    @Autowired
    private AiLearningService aiService;

    // =====================================================
    // 1. SEARCH / GENERATE ROADMAP
    // =====================================================
    @PostMapping("/roadmap")
    public ResponseEntity<LearningPath> getRoadmap(
            @RequestBody Map<String, String> payload) {

        return ResponseEntity.ok(
                aiService.getOrGenerateRoadmap(payload.get("domain"))
        );
    }

    // =====================================================
    // 2. GET TOPIC NOTES (DIRECT – NO SUBTOPICS)
    // =====================================================
    @GetMapping("/topic/{id}/content")
    public ResponseEntity<Topic> getTopicContent(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                aiService.getTopicContent(id)
        );
    }

    // =====================================================
    // 3. CLEAR TOPIC CONTENT (RETRY SUPPORT)
    // =====================================================
    @DeleteMapping("/topic/{id}/clear")
    public ResponseEntity<Void> clearTopicContent(
            @PathVariable Long id) {

        aiService.clearTopicContent(id);
        return ResponseEntity.ok().build();
    }

    // =====================================================
    // 4. GET ALL SAVED ROADMAPS (DASHBOARD)
    // =====================================================
    @GetMapping("/all-paths")
    public ResponseEntity<List<LearningPath>> allPaths() {
        return ResponseEntity.ok(
                aiService.getAllSavedPaths()
        );
    }

    // =====================================================
    // 5. 🎥 MODULE WATCH (LECTURE MODE)
    // =====================================================
    @PostMapping("/explain-module")
    public ResponseEntity<String> explainModule(
            @RequestBody Map<String, Object> payload) {

        return ResponseEntity.ok(
                aiService.explainModule(
                        (String) payload.get("moduleName"),
                        (List<String>) payload.get("topics")
                )
        );
    }

    // =====================================================
    // 6. 🎧 TOPIC WATCH (LECTURE MODE)
    // =====================================================
    @PostMapping("/explain-topic")
    public ResponseEntity<String> explainTopic(
            @RequestBody Map<String, String> payload) {

        return ResponseEntity.ok(
                aiService.explainTopic(
                        payload.get("moduleName"),
                        payload.get("topicName")
                )
        );
    }
}
