
//////
//////package com.conceptcraft.service;
//////
//////import org.springframework.beans.factory.annotation.Value;
//////import org.springframework.stereotype.Service;
//////import org.springframework.web.reactive.function.client.WebClient;
//////import reactor.core.publisher.Mono;
//////
//////import java.util.Map;
//////
//////@Service
//////public class AiService {
//////
//////    // ---------------------------------------------------------------
//////    // CONFIGURATION
//////    // ---------------------------------------------------------------
//////    
//////    // Application.properties se API Key uthayega.
//////    // Agar wahan nahi hai, to default value hardcode kar sakte hain testing ke liye.
//////    @Value("${gemini.api.key}") 
//////    private String apiKey;
//////
//////    private final WebClient webClient;
//////
//////    public AiService(WebClient.Builder webClientBuilder) {
//////        this.webClient = webClientBuilder.baseUrl("[https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent](https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent)").build();
//////    }
//////
//////    // =================================================================
//////    // 1. GENERATE MOCK INTERVIEW QUESTIONS (NEW FEATURE)
//////    // =================================================================
//////    public String generateMockInterviewQuestions(String domain, String roundType) {
//////        String prompt = "";
//////
//////        switch (roundType) {
//////            case "APTITUDE":
//////                prompt = "Act as an Interviewer. Generate 5 Aptitude (Quantitative & Logical) multiple-choice questions for a " + domain + " role. " +
//////                         "Strictly return ONLY a raw JSON array. No Markdown. " +
//////                         "Format: [{\"id\": 1, \"question\": \"...\", \"options\": [\"A\", \"B\", \"C\", \"D\"], \"correctAnswer\": \"...\"}]";
//////                break;
//////            
//////            case "DSA":
//////                // DSA ke liye hum HTML format mang rahe hain taaki question sundar dikhe
//////                prompt = "Act as a Technical Interviewer. Generate 1 unique Medium-level Data Structures and Algorithms (DSA) coding problem relevant to " + domain + ". " +
//////                         "Return a JSON object. The 'question' field should contain HTML (use <h3>, <p>, <pre> tags) for formatting. " +
//////                         "Format: { \"question\": \"<h3>Problem...</h3>\", \"type\": \"DSA\" } " +
//////                         "Do not provide the solution code.";
//////                break;
//////            
//////            case "THEORY":
//////                prompt = "Act as a Technical Interviewer. Generate 5 conceptual interview questions for " + domain + ". " +
//////                         "Return ONLY a raw JSON array. " +
//////                         "Format: [{\"question\": \"...\", \"type\": \"THEORY\"}]";
//////                break;
//////                
//////            default:
//////                return "{\"error\": \"Invalid Round Type\"}";
//////        }
//////
//////        return callGeminiApi(prompt);
//////    }
//////
//////    // =================================================================
//////    // 2. EVALUATE ANSWER (SCORING & FEEDBACK)
//////    // =================================================================
//////    public String evaluateAnswer(String question, String userAnswer, String type) {
//////        String prompt = "You are a strict Technical Interviewer. " +
//////                 "Evaluate this candidate's answer based on correctness, logic, and clarity. \n\n" +
//////                 "Question: \"" + question + "\" \n" +
//////                 "Candidate Answer: \"" + userAnswer + "\" \n\n" +
//////                 "Return ONLY a raw JSON object (No Markdown, No backticks). Format: \n" +
//////                 "{ \"score\": 7, \"feedback\": \"...\", \"idealAnswer\": \"...\" } \n" +
//////                 "Score must be an integer out of 10.";
//////        
//////        return callGeminiApi(prompt);
//////    }
//////
//////    // =================================================================
//////    // 3. ROADMAP GENERATION (OLD FEATURE - KEEPING IT)
//////    // =================================================================
//////    public String getAiRoadmap(String domain) {
//////        String prompt = "Generate a learning roadmap for " + domain + ". " +
//////                "Return a JSON object with a 'topics' array. " +
//////                "Format: { \"title\": \"" + domain + "\", \"topics\": [ { \"title\": \"...\", \"subTopics\": [...] } ] }";
//////        return callGeminiApi(prompt);
//////    }
//////
//////    // =================================================================
//////    // 4. CORE HELPER METHOD: CALL GEMINI API
//////    // =================================================================
//////    private String callGeminiApi(String prompt) {
//////        try {
//////            // Request Body create karna Gemini format mein
//////            Map<String, Object> requestBody = Map.of(
//////                "contents", new Object[]{
//////                    Map.of("parts", new Object[]{
//////                        Map.of("text", prompt)
//////                    })
//////                }
//////            );
//////
//////            // API Call
//////            String response = webClient.post()
//////                    .uri(uriBuilder -> uriBuilder.queryParam("key", apiKey).build())
//////                    .bodyValue(requestBody)
//////                    .retrieve()
//////                    .bodyToMono(String.class)
//////                    .block(); // Blocking call for simplicity
//////
//////            // JSON Clean karna (Helper method call)
//////            return extractTextFromGeminiResponse(response);
//////
//////        } catch (Exception e) {
//////            e.printStackTrace();
//////            return "{\"error\": \"AI Service Failed: " + e.getMessage() + "\"}";
//////        }
//////    }
//////
//////    // Helper: Response Parse karna aur Clean karna
//////    private String extractTextFromGeminiResponse(String rawJson) {
//////        try {
//////            // Simple parsing logic. Better to use Jackson/Gson library here strictly, 
//////            // but for raw string manipulation to find "text": "..."
//////            
//////            // 1. Find the "text" field content manually or via object mapper
//////            // Note: For production, use ObjectMapper. Here is a quick extraction for clarity:
//////            com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
//////            com.fasterxml.jackson.databind.JsonNode root = mapper.readTree(rawJson);
//////            
//////            String text = root.path("candidates").get(0)
//////                              .path("content").path("parts").get(0)
//////                              .path("text").asText();
//////
//////            // 2. CLEANUP: Remove Markdown (```json ... ```)
//////            text = text.trim();
//////            if (text.startsWith("```json")) {
//////                text = text.substring(7);
//////            } else if (text.startsWith("```")) {
//////                text = text.substring(3);
//////            }
//////            if (text.endsWith("```")) {
//////                text = text.substring(0, text.length() - 3);
//////            }
//////            
//////            return text.trim();
//////
//////        } catch (Exception e) {
//////            return rawJson; // Agar parse fail ho jaye to raw return kar do
//////        }
//////    }
//////}
////
//
//
//package com.conceptcraft.service;
//
//import com.conceptcraft.entity.InterviewQuestion;
//import com.fasterxml.jackson.core.type.TypeReference;
//import com.fasterxml.jackson.databind.JsonNode;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Service;
//import org.springframework.web.reactive.function.client.WebClient;
//
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Map;
//
//@Service
//public class AiService {
//
//    @Value("${gemini.api.key}")
//    private String apiKey;
//
//    private final WebClient webClient;
//    private final ObjectMapper objectMapper;
//
//    // 🔴 FIX: URL template with placeholder for key to avoid Encoding issues with ':'
//    private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={key}";
//
//    public AiService(WebClient.Builder webClientBuilder) {
//        // Base URL yahan set nahi karenge taaki flexibility rahe
//        this.webClient = webClientBuilder.build();
//        this.objectMapper = new ObjectMapper();
//    }
//
//    // =================================================================
//    // 1. FETCH QUESTIONS FROM AI (Legacy Support)
//    // =================================================================
//    public List<InterviewQuestion> fetchQuestionsFromAI(String topicName) {
//        String prompt = "Generate 5 technical interview questions for the topic '" + topicName + "'. " +
//                        "Include the question text, a brief answer, and difficulty level (Easy, Medium, Hard). " +
//                        "Return ONLY a raw JSON array. Do not use Markdown blocks. " +
//                        "Format: [{\"question\": \"...\", \"answer\": \"...\", \"difficulty\": \"Medium\"}]";
//
//        String jsonResponse = callGeminiApi(prompt);
//
//        try {
//            return objectMapper.readValue(jsonResponse, new TypeReference<List<InterviewQuestion>>(){});
//        } catch (Exception e) {
//            System.err.println("Failed to parse AI Questions: " + e.getMessage());
//            return new ArrayList<>();
//        }
//    }
//
//    // =================================================================
//    // 2. GENERATE MOCK INTERVIEW QUESTIONS (New Feature)
//    // =================================================================
//    public String generateMockInterviewQuestions(String domain, String roundType) {
//        String prompt = "";
//
//        switch (roundType) {
//            case "APTITUDE":
//                prompt = "Act as an Interviewer. Generate 5 Aptitude (Quantitative & Logical) multiple-choice questions for a " + domain + " role. " +
//                         "Strictly return ONLY a raw JSON array. No Markdown. " +
//                         "Format: [{\"id\": 1, \"question\": \"...\", \"options\": [\"A\", \"B\", \"C\", \"D\"], \"correctAnswer\": \"...\"}]";
//                break;
//            
//            case "DSA":
//                prompt = "Act as a Technical Interviewer. Generate 1 unique Medium-level Data Structures and Algorithms (DSA) coding problem relevant to " + domain + ". " +
//                         "Return a JSON object. The 'question' field should contain HTML (use <h3>, <p>, <pre> tags) for formatting. " +
//                         "Format: { \"question\": \"<h3>Problem...</h3>\", \"type\": \"DSA\" } " +
//                         "Do not provide the solution code.";
//                break;
//            
//            case "THEORY":
//                prompt = "Act as a Technical Interviewer. Generate 5 conceptual interview questions for " + domain + ". " +
//                         "Return ONLY a raw JSON array. " +
//                         "Format: [{\"question\": \"...\", \"type\": \"THEORY\"}]";
//                break;
//                
//            default:
//                return "{\"error\": \"Invalid Round Type\"}";
//        }
//
//        return callGeminiApi(prompt);
//    }
//
//    // =================================================================
//    // 3. EVALUATE ANSWER (Scoring Logic)
//    // =================================================================
//    public String evaluateAnswer(String question, String userAnswer, String type) {
//        String prompt = "You are a strict Technical Interviewer. " +
//                 "Evaluate this candidate's answer based on correctness, logic, and clarity. \n\n" +
//                 "Question: \"" + question + "\" \n" +
//                 "Candidate Answer: \"" + userAnswer + "\" \n\n" +
//                 "Return ONLY a raw JSON object (No Markdown). Format: \n" +
//                 "{ \"score\": 7, \"feedback\": \"...\", \"idealAnswer\": \"...\" } \n" +
//                 "Score must be an integer out of 10.";
//        
//        return callGeminiApi(prompt);
//    }
//    
//    // =================================================================
//    // 4. ROADMAP GENERATION (Helper)
//    // =================================================================
//    public String getAiRoadmap(String domain) {
//        String prompt = "Generate a learning roadmap for " + domain + ". " +
//                "Return a JSON object with a 'topics' array. " +
//                "Format: { \"title\": \"" + domain + "\", \"topics\": [ { \"title\": \"...\", \"subTopics\": [...] } ] }";
//        return callGeminiApi(prompt);
//    }
//
//    // =================================================================
//    // 5. CORE HELPER METHOD: CALL GEMINI API (FIXED URL LOGIC)
//    // =================================================================
//    private String callGeminiApi(String prompt) {
//        try {
//            Map<String, Object> requestBody = Map.of(
//                "contents", new Object[]{
//                    Map.of("parts", new Object[]{
//                        Map.of("text", prompt)
//                    })
//                }
//            );
//
//            // 🔴 FIX: Using URI template to handle API Key and Colon correctly
//            String response = webClient.post()
//                    .uri(GEMINI_API_URL, apiKey) // Ye {key} ko replace karega safely
//                    .bodyValue(requestBody)
//                    .retrieve()
//                    .bodyToMono(String.class)
//                    .block();
//
//            return extractTextFromGeminiResponse(response);
//
//        } catch (Exception e) {
//            e.printStackTrace();
//            // Error handling JSON return
//            return "{\"error\": \"AI Service Failed\", \"details\": \"" + e.getMessage() + "\"}"; 
//        }
//    }
//
//    // Helper: Response Parse & Clean
//    private String extractTextFromGeminiResponse(String rawJson) {
//        try {
//            JsonNode root = objectMapper.readTree(rawJson);
//            String text = root.path("candidates").get(0)
//                              .path("content").path("parts").get(0)
//                              .path("text").asText();
//
//            text = text.trim();
//            if (text.startsWith("```json")) {
//                text = text.substring(7);
//            } else if (text.startsWith("```")) {
//                text = text.substring(3);
//            }
//            if (text.endsWith("```")) {
//                text = text.substring(0, text.length() - 3);
//            }
//            
//            return text.trim();
//
//        } catch (Exception e) {
//            return rawJson; 
//        }
//    }
//}

package com.conceptcraft.service;

import com.conceptcraft.entity.InterviewQuestion;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class AiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    // Google Gemini API URL (v1.5 Flash Model)
    private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={key}";

    public AiService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
        this.objectMapper = new ObjectMapper();
    }

    // =================================================================
    // 🎯 MAIN LOGIC: JOB ROLE BASED GENERATION
    // =================================================================
    public String generateMockInterviewQuestions(String domain, String roundType) {
        String prompt = "";

        // Hum AI ko bol rahe hain ki wo "Interviewer" bane us SPECIFIC ROLE ke liye
        switch (roundType) {
            case "APTITUDE":
                prompt = "Act as a Hiring Manager for the position of '" + domain + "'. " +
                         "Generate 5 high-quality Aptitude/Logical Reasoning questions relevant to a " + domain + " candidate. " +
                         "Strictly return ONLY a raw JSON array. No Markdown. " +
                         "Format: [{\"id\": 1, \"question\": \"...\", \"options\": [\"A\", \"B\", \"C\", \"D\"], \"correctAnswer\": \"...\"}]";
                break;
            
            case "DSA":
                prompt = "Act as a Senior Technical Lead hiring a '" + domain + "'. " +
                         "Generate 1 Data Structures & Algorithms (DSA) coding problem that is commonly asked in " + domain + " interviews. " +
                         "Return a JSON object with HTML formatting for the question. " +
                         "Format: { \"question\": \"<h3>Problem Title</h3><p>Detailed problem statement...</p>\", \"type\": \"DSA\" } " +
                         "Do not provide the solution code.";
                break;
            
            case "THEORY":
                prompt = "Act as a Senior Interviewer hiring for the role of '" + domain + "'. " +
                         "Generate 5 critical technical interview questions that test the core concepts of " + domain + ". " +
                         "Questions should focus on 'Why', 'How', and 'Architecture' relevant to " + domain + ". " +
                         "Return ONLY a raw JSON array. " +
                         "Format: [{\"question\": \"...\", \"type\": \"THEORY\"}]";
                break;
                
            default:
                return "{\"error\": \"Invalid Round Type\"}";
        }

        return callGeminiApi(prompt);
    }

    // =================================================================
    // ANSWER EVALUATION (Strict Checking)
    // =================================================================
    public String evaluateAnswer(String question, String userAnswer, String type) {
        String prompt = "You are an expert interviewer. " +
                 "Analyze this candidate's answer. Be strict about technical accuracy. \n\n" +
                 "Question: \"" + question + "\" \n" +
                 "Answer: \"" + userAnswer + "\" \n\n" +
                 "Return ONLY a raw JSON object (No Markdown). " +
                 "Format: { \"score\": 7, \"feedback\": \"...\", \"idealAnswer\": \"...\" } (Score out of 10)";
        
        return callGeminiApi(prompt);
    }

    // ... (Baaki ke purane methods: fetchQuestionsFromAI, getAiRoadmap, callGeminiApi same rahenge) ...
    // Niche wala code copy-paste kar lijiye agar aapke paas missing hai:

    public List<InterviewQuestion> fetchQuestionsFromAI(String topicName) {
        String prompt = "Generate 5 interview questions for topic '" + topicName + "'. JSON Array format.";
        String jsonResponse = callGeminiApi(prompt);
        try {
            return objectMapper.readValue(jsonResponse, new TypeReference<List<InterviewQuestion>>(){});
        } catch (Exception e) { return new ArrayList<>(); }
    }

    public String getAiRoadmap(String domain) {
        String prompt = "Generate a roadmap for " + domain + ". Return JSON with 'topics' array.";
        return callGeminiApi(prompt);
    }

    private String callGeminiApi(String prompt) {
        try {
            Map<String, Object> requestBody = Map.of("contents", new Object[]{Map.of("parts", new Object[]{Map.of("text", prompt)})});
            String response = webClient.post().uri(GEMINI_API_URL, apiKey).bodyValue(requestBody).retrieve().bodyToMono(String.class).block();
            return extractTextFromGeminiResponse(response);
        } catch (Exception e) { return "[]"; }
    }

    private String extractTextFromGeminiResponse(String rawJson) {
        try {
            JsonNode root = objectMapper.readTree(rawJson);
            String text = root.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
            text = text.trim();
            if (text.startsWith("```json")) text = text.substring(7);
            if (text.startsWith("```")) text = text.substring(3);
            if (text.endsWith("```")) text = text.substring(0, text.length() - 3);
            return text.trim();
        } catch (Exception e) { return rawJson; }
    }
    
 // =================================================================
    // 🟢 NEW METHOD FOR VIDEO TUTOR (Generic Prompt Handler)
    // =================================================================
    public String generateContent(String prompt) {
        // This simply calls your existing private method
        return callGeminiApi(prompt);
    }
}