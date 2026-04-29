//package com.conceptcraft.dto;
//
//import lombok.Data;
//import java.util.List;
//
//@Data
//public class TopicDetailDTO {
//    
//    private Long id;
//    private String title;
//    
//    // Boolean flag to show a green checkmark on the UI
//    private boolean isCompleted;
//    
//    // Nested list of educational content sections
//    private List<SubTopicDTO> subTopics;
//    
//    // Nested list of practice questions associated with this topic
//    private List<QuestionDTO> questions;
//    
//    // --- Inner Classes for Nested Data ---
//    
//    @Data
//    public static class SubTopicDTO {
//        private Long id;
//        private String title;
//        
//        // The actual learning content (HTML or Markdown)
//        private String content;
//    }
//    
//    @Data
//    public static class QuestionDTO {
//        private Long id;
//        private String question;
//        
//        // Hidden on UI until user clicks "Show Answer"
//        private String answer;
//    }
//} 


package com.conceptcraft.dto;

import lombok.Data;
import java.util.List;

@Data
public class TopicDetailDTO {
    
    private Long id;
    private String title;
    
    // 1. THIS WAS THE MISSING FIELD causing "dto.setCompleted" error
    private boolean isCompleted; 
    
    // 2. THIS WAS THE MISSING FIELD causing issues with mapping sub-topics
    private List<SubTopicDTO> subTopics;
    
    private List<QuestionDTO> questions;
    
    // --- Inner Classes ---
    
    @Data
    public static class SubTopicDTO {
        private Long id;
        private String title;
        private String content;
    }
    
    @Data
    public static class QuestionDTO {
        private Long id;
        private String question;
        private String answer;
    }
}