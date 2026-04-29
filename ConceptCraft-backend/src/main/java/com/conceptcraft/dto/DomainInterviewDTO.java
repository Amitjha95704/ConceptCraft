//package com.conceptcraft.dto;
//
//import com.conceptcraft.entity.InterviewQuestion;
//import java.util.List;
//import java.util.Map;
//
//public class DomainInterviewDTO {
//    private String domainName;
//    // Map format: "Core Java" -> [List of Questions], "Spring Boot" -> [List of Questions]
//    private Map<String, List<InterviewQuestion>> topicWiseQuestions;
//
//    // Constructor, Getters, Setters
//    public DomainInterviewDTO(String domainName, Map<String, List<InterviewQuestion>> topicWiseQuestions) {
//        this.domainName = domainName;
//        this.topicWiseQuestions = topicWiseQuestions;
//    }
//    
//    public String getDomainName() { return domainName; }
//    public Map<String, List<InterviewQuestion>> getTopicWiseQuestions() { return topicWiseQuestions; }
//}

package com.conceptcraft.dto;

import com.conceptcraft.entity.InterviewQuestion;
import lombok.Data;
import java.util.List;

@Data // @Data zaroori hai taaki getters/setters automatic ban jayein
public class DomainInterviewDTO {

    private String domainName;

    // Service file mein aap yahi list set karne ki koshish kar rahe hain
    private List<InterviewQuestion> questions; 

}