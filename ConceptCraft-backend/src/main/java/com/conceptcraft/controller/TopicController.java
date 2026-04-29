////package com.conceptcraft.controller;
////
////import com.conceptcraft.dto.TopicDetailDTO;
////import com.conceptcraft.service.ContentService;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.http.ResponseEntity;
////import org.springframework.web.bind.annotation.*;
////
////@RestController
////@RequestMapping("/api/topics")
////@CrossOrigin(origins = "http://localhost:3000")
////public class TopicController {
////
////    @Autowired
////    private ContentService contentService;
////
////    // Get detailed topic view (Content + Interview Questions)
////    @GetMapping("/{id}")
////    public ResponseEntity<TopicDetailDTO> getTopicById(@PathVariable Long id) {
////        // The service handles the complex logic of converting Entity -> DTO
////        TopicDetailDTO topicDTO = contentService.getTopicDetails(id);
////        return ResponseEntity.ok(topicDTO);
////    }
////}
//
//package com.conceptcraft.controller;
//
//import com.conceptcraft.entity.SubTopic;
//import com.conceptcraft.service.AiLearningService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/ai-learning/topic") // Frontend URL match karne ke liye
//@CrossOrigin(origins = "http://localhost:3000")
//public class TopicController {
//
//    @Autowired
//    private AiLearningService aiService;
//
//    // Workflow: User clicks "OOPs" -> Get SubTopics (Class, Object...)
//    @GetMapping("/{id}/expand")
//    public ResponseEntity<List<SubTopic>> expandTopic(@PathVariable Long id) {
//        return ResponseEntity.ok(aiService.getSubTopics(id));
//    }
//}