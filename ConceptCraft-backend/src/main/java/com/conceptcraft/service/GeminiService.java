//////
////////package com.conceptcraft.service;
////////
////////import com.fasterxml.jackson.databind.JsonNode;
////////import com.fasterxml.jackson.databind.ObjectMapper;
////////import org.springframework.beans.factory.annotation.Value;
////////import org.springframework.http.HttpEntity;
////////import org.springframework.http.HttpHeaders;
////////import org.springframework.http.MediaType;
////////import org.springframework.http.ResponseEntity;
////////import org.springframework.stereotype.Service;
////////import org.springframework.web.client.HttpClientErrorException;
////////import org.springframework.web.client.RestTemplate;
////////
////////import java.util.HashMap;
////////import java.util.List;
////////import java.util.Map;
////////import java.util.regex.Matcher;
////////import java.util.regex.Pattern;
////////
////////@Service
////////public class GeminiService {
////////
////////    @Value("${gemini.api.url}")
////////    private String apiUrl;
////////
////////    @Value("${gemini.api.key}")
////////    private String apiKey;
////////
////////    private final RestTemplate restTemplate = new RestTemplate();
////////    private final ObjectMapper objectMapper = new ObjectMapper();
////////
////////    // 1. Generate Roadmap
////////    public String generateRoadmap(String domain) {
////////        String prompt = "Create a structured learning roadmap for '" + domain + "'. " +
////////                "Return ONLY raw JSON. Do not use Markdown. " +
////////                "Structure: { \"modules\": [ { \"title\": \"Module Name\", \"topics\": [\"Topic 1\", \"Topic 2\"] } ] }";
////////        return callGemini(prompt, true); // true = expects Object {}
////////    }
////////
////////    // 2. Generate Sub-Topics
////////    public String generateSubTopics(String topicName) {
////////        String prompt = "Break down the technical topic '" + topicName + "' into a list of specific sub-concepts. " +
////////                "Return ONLY a raw JSON array of strings. No conversational text. " +
////////                "Example: [\"Concept 1\", \"Concept 2\"]";
////////        return callGemini(prompt, false); // false = expects Array []
////////    }
////////
////////    // 3. Generate Content
////////    public String generateTopicContent(String subTopicName) {
////////        String prompt = "Explain '" + subTopicName + "' for a technical interview. " +
////////                "Return ONLY raw JSON. No Markdown. " +
////////                "Structure: { " +
////////                "\"title\": \"Title\", " +
////////                "\"definition\": \"Definition\", " +
////////                "\"whyUsed\": \"Why do we use it?\", " +
////////                "\"explanation\": \"Detailed explanation\", " +
////////                "\"codeExample\": \"Java code snippet\", " +
////////                "\"interviewQuestions\": [ { \"question\": \"Q?\", \"answer\": \"A\" } ] " +
////////                "}";
////////        return callGemini(prompt, true); // true = expects Object {}
////////    }
////////
////////    // --- MAIN API CALL LOGIC ---
////////    private String callGemini(String prompt, boolean isObject) {
////////        try {
////////            HttpHeaders headers = new HttpHeaders();
////////            headers.setContentType(MediaType.APPLICATION_JSON);
////////            
////////            // Check if using Groq (Bearer) or Google (x-goog-api-key)
////////            if (apiUrl.contains("groq")) {
////////                headers.set("Authorization", "Bearer " + apiKey);
////////            } else {
////////                headers.set("x-goog-api-key", apiKey);
////////            }
////////
////////            // Construct Request Body
////////            Map<String, Object> body = new HashMap<>();
////////            
////////            if (apiUrl.contains("groq")) {
////////                // OpenAI/Groq Format
////////                body.put("model", "llama3-8b-8192");
////////                body.put("messages", List.of(Map.of("role", "user", "content", prompt)));
////////            } else {
////////                // Google Gemini Format
////////                Map<String, Object> content = new HashMap<>();
////////                content.put("parts", List.of(Map.of("text", prompt)));
////////                body.put("contents", List.of(content));
////////            }
////////
////////            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
////////            ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, request, String.class);
////////
////////            // Extract Text
////////            JsonNode root = objectMapper.readTree(response.getBody());
////////            String rawText;
////////            
////////            if (apiUrl.contains("groq")) {
////////                rawText = root.path("choices").get(0).path("message").path("content").asText();
////////            } else {
////////                rawText = root.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
////////            }
////////
////////            // ✅ CLEANUP STEP: Extract ONLY the JSON part
////////            return extractJson(rawText, isObject);
////////
////////        } catch (HttpClientErrorException e) {
////////            System.err.println("API Error: " + e.getResponseBodyAsString());
////////            return "{\"error\": \"AI Service Failed: " + e.getMessage() + "\"}";
////////        } catch (Exception e) {
////////            e.printStackTrace();
////////            return "{\"error\": \"System Error: " + e.getMessage() + "\"}";
////////        }
////////    }
////////
////////    // --- HELPER TO CLEAN "CHATTY" AI RESPONSES ---
////////    private String extractJson(String text, boolean isObject) {
////////        text = text.trim();
////////        
////////        // If it looks clean, return it
////////        if (isObject && text.startsWith("{") && text.endsWith("}")) return text;
////////        if (!isObject && text.startsWith("[") && text.endsWith("]")) return text;
////////
////////        // Otherwise, use regex to find the JSON block inside the text
////////        // Looks for [ ... ] or { ... } ignoring whitespace/newlines
////////        String regex = isObject ? "\\{.*\\}" : "\\[.*\\]";
////////        Pattern pattern = Pattern.compile(regex, Pattern.DOTALL);
////////        Matcher matcher = pattern.matcher(text);
////////
////////        if (matcher.find()) {
////////            return matcher.group();
////////        }
////////        
////////        // If extraction fails, return the original (it might fail parsing later, but we tried)
////////        return text;
////////    }
////////}
//////
//////package com.conceptcraft.service;
//////
//////import com.fasterxml.jackson.databind.JsonNode;
//////import com.fasterxml.jackson.databind.ObjectMapper;
//////import org.springframework.beans.factory.annotation.Value;
//////import org.springframework.http.HttpEntity;
//////import org.springframework.http.HttpHeaders;
//////import org.springframework.http.MediaType;
//////import org.springframework.http.ResponseEntity;
//////import org.springframework.stereotype.Service;
//////import org.springframework.web.client.HttpClientErrorException;
//////import org.springframework.web.client.RestTemplate;
//////
//////import java.util.HashMap;
//////import java.util.List;
//////import java.util.Map;
//////
//////@Service
//////public class GeminiService {
//////
//////    @Value("${gemini.api.url}")
//////    private String apiUrl;
//////
//////    @Value("${gemini.api.key}")
//////    private String apiKey;
//////
//////    private final RestTemplate restTemplate = new RestTemplate();
//////    private final ObjectMapper objectMapper = new ObjectMapper();
//////
//////    // 1. Generate Roadmap
//////    public String generateRoadmap(String domain) {
//////        String prompt = "Create a structured learning roadmap for '" + domain + "'. " +
//////                "Return ONLY raw JSON. Do not say 'Here is the JSON'. " +
//////                "Structure: { \"modules\": [ { \"title\": \"Module Name\", \"topics\": [\"Topic 1\", \"Topic 2\"] } ] }";
//////        return callGemini(prompt, true); // true = expects Object {}
//////    }
//////
//////    // 2. Generate Sub-Topics
//////    public String generateSubTopics(String topicName) {
//////        String prompt = "Break down the technical topic '" + topicName + "' into a list of specific sub-concepts. " +
//////                "Return ONLY a raw JSON array of strings. Do not say 'Here is the list'. " +
//////                "Example: [\"Concept 1\", \"Concept 2\"]";
//////        return callGemini(prompt, false); // false = expects Array []
//////    }
//////
//////    // 3. Generate Content
//////    public String generateTopicContent(String subTopicName) {
//////        String prompt = "Explain '" + subTopicName + "' for a technical interview. " +
//////                "Return ONLY raw JSON. No Markdown. " +
//////                "Structure: { " +
//////                "\"title\": \"Title\", " +
//////                "\"definition\": \"Definition\", " +
//////                "\"whyUsed\": \"Why do we use it?\", " +
//////                "\"explanation\": \"Detailed explanation\", " +
//////                "\"codeExample\": \"Java code snippet\", " +
//////                "\"interviewQuestions\": [ { \"question\": \"Q?\", \"answer\": \"A\" } ] " +
//////                "}";
//////        return callGemini(prompt, true); // true = expects Object {}
//////    }
//////
//////    // --- MAIN API CALL LOGIC ---
//////    private String callGemini(String prompt, boolean isObject) {
//////        try {
//////            HttpHeaders headers = new HttpHeaders();
//////            headers.setContentType(MediaType.APPLICATION_JSON);
//////            
//////            // Auto-detect if using Groq (Bearer) or Google (x-goog-api-key)
//////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
//////                headers.set("Authorization", "Bearer " + apiKey);
//////            } else {
//////                headers.set("x-goog-api-key", apiKey);
//////            }
//////
//////            // Construct Request Body
//////            Map<String, Object> body = new HashMap<>();
//////            
//////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
//////                // Groq/OpenAI Format
//////                body.put("model", "llama3-8b-8192"); // Use 'llama3-70b-8192' if you want smarter results
//////                body.put("messages", List.of(Map.of("role", "user", "content", prompt)));
//////            } else {
//////                // Google Gemini Format
//////                Map<String, Object> content = new HashMap<>();
//////                content.put("parts", List.of(Map.of("text", prompt)));
//////                body.put("contents", List.of(content));
//////            }
//////
//////            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
//////            ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, request, String.class);
//////
//////            // Extract Raw Text
//////            JsonNode root = objectMapper.readTree(response.getBody());
//////            String rawText;
//////            
//////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
//////                rawText = root.path("choices").get(0).path("message").path("content").asText();
//////            } else {
//////                rawText = root.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
//////            }
//////
//////            // ✅ SURGICAL CLEANUP: Manually cut out the JSON part
//////            return extractJsonManually(rawText, isObject);
//////
//////        } catch (HttpClientErrorException e) {
//////            System.err.println("API Error: " + e.getResponseBodyAsString());
//////            return "{\"error\": \"AI Service Failed: " + e.getMessage() + "\"}";
//////        } catch (Exception e) {
//////            e.printStackTrace();
//////            return "{\"error\": \"System Error: " + e.getMessage() + "\"}";
//////        }
//////    }
//////
//////    // --- NEW ROBUST EXTRACTOR ---
//////    private String extractJsonManually(String text, boolean isObject) {
//////        text = text.trim();
//////
//////        int start, end;
//////        
//////        if (isObject) {
//////            // Find first '{' and last '}'
//////            start = text.indexOf("{");
//////            end = text.lastIndexOf("}");
//////        } else {
//////            // Find first '[' and last ']'
//////            start = text.indexOf("[");
//////            end = text.lastIndexOf("]");
//////        }
//////
//////        // If valid markers found, cut the string
//////        if (start != -1 && end != -1 && end > start) {
//////            return text.substring(start, end + 1);
//////        }
//////
//////        // If extraction failed, return original (will likely fail parsing, but we tried)
//////        return text;
//////    }
//////}
////
////
////package com.conceptcraft.service;
////
////import com.conceptcraft.entity.InterviewQuestion;
////import com.fasterxml.jackson.core.type.TypeReference;
////import com.fasterxml.jackson.databind.JsonNode;
////import com.fasterxml.jackson.databind.ObjectMapper;
////import org.springframework.beans.factory.annotation.Value;
////import org.springframework.http.HttpEntity;
////import org.springframework.http.HttpHeaders;
////import org.springframework.http.MediaType;
////import org.springframework.http.ResponseEntity;
////import org.springframework.stereotype.Service;
////import org.springframework.web.client.RestTemplate;
////
////import java.util.Collections;
////import java.util.HashMap;
////import java.util.List;
////import java.util.Map;
////
////@Service
////public class GeminiService {
////
////    @Value("${gemini.api.url}")
////    private String apiUrl;
////
////    @Value("${gemini.api.key}")
////    private String apiKey;
////
////    private final RestTemplate restTemplate = new RestTemplate();
////    private final ObjectMapper objectMapper = new ObjectMapper();
////
////    // ======================================================
////    // 1. GENERATE ROADMAP
////    // ======================================================
////    public String generateRoadmap(String domain) {
////        String prompt =
////                "Create a structured learning roadmap for '" + domain + "'. " +
////                "Return ONLY raw JSON. Do not say 'Here is the JSON'. " +
////                "Structure: { \"modules\": [ { \"title\": \"Module Name\", \"topics\": [\"Topic 1\", \"Topic 2\"] } ] }";
////
////        return callGemini(prompt, true);
////    }
////
////    // ======================================================
////    // 2. GENERATE SUB-TOPICS
////    // ======================================================
////    public String generateSubTopics(String topicName) {
////        String prompt =
////                "Break down the technical topic '" + topicName + "' into a list of specific sub-concepts. " +
////                "Return ONLY a raw JSON array of strings. Do not say 'Here is the list'. " +
////                "Example: [\"Concept 1\", \"Concept 2\"]";
////
////        return callGemini(prompt, false);
////    }
////
////    // ======================================================
////    // 3. GENERATE TOPIC CONTENT
////    // ======================================================
////    public String generateTopicContent(String subTopicName) {
////        String prompt =
////                "Explain '" + subTopicName + "' for a technical interview. " +
////                "Return ONLY raw JSON. No Markdown. " +
////                "Structure: { " +
////                "\"title\": \"Title\", " +
////                "\"definition\": \"Definition\", " +
////                "\"whyUsed\": \"Why do we use it?\", " +
////                "\"explanation\": \"Detailed explanation\", " +
////                "\"codeExample\": \"Java code snippet\", " +
////                "\"interviewQuestions\": [ { \"question\": \"Q?\", \"answer\": \"A\" } ] " +
////                "}";
////
////        return callGemini(prompt, true);
////    }
////
////    // ======================================================
////    // 4. GENERATE INTERVIEW QUESTIONS (ARRAY)
////    // ======================================================
////    public List<InterviewQuestion> generateQuestions(String topic, String difficulty, int count) {
////
////        String prompt = String.format(
////                "Generate %d %s level interview questions about '%s'. " +
////                "Include a model answer, list of companies (e.g. TCS, Wipro), and related topics. " +
////                "Return ONLY a raw JSON Array. Do not use Markdown. " +
////                "Structure: " +
////                "[{\"questionText\": \"...\", \"answer\": \"...\", \"difficulty\": \"...\", " +
////                "\"askedByCompanies\": [\"...\"], \"relatedTopics\": [\"...\"]}]",
////                count, difficulty, topic
////        );
////
////        String jsonResponse = callGemini(prompt, false);
////
////        try {
////            return objectMapper.readValue(
////                    jsonResponse,
////                    new TypeReference<List<InterviewQuestion>>() {}
////            );
////        } catch (Exception e) {
////            e.printStackTrace();
////            return Collections.emptyList();
////        }
////    }
////
////    // ======================================================
////    // 5. GENERIC CONTENT GENERATOR (✅ REQUIRED FIX)
////    // Used by QuizService & custom prompts
////    // ======================================================
////    public String generateContent(String prompt) {
////        // We don't force object/array extraction here
////        // Let frontend / service decide how to parse
////        return callGemini(prompt, false);
////    }
////
////    // ======================================================
////    // MAIN GEMINI API CALL
////    // ======================================================
////    private String callGemini(String prompt, boolean isObject) {
////        try {
////            HttpHeaders headers = new HttpHeaders();
////            headers.setContentType(MediaType.APPLICATION_JSON);
////
////            // Header handling for Gemini / Groq / OpenAI
////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
////                headers.set("Authorization", "Bearer " + apiKey);
////            } else {
////                headers.set("x-goog-api-key", apiKey);
////            }
////
////            Map<String, Object> body = new HashMap<>();
////
////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
////                body.put("model", "llama3-8b-8192");
////                body.put("messages",
////                        List.of(Map.of("role", "user", "content", prompt)));
////            } else {
////                Map<String, Object> content = new HashMap<>();
////                content.put("parts", List.of(Map.of("text", prompt)));
////                body.put("contents", List.of(content));
////            }
////
////            HttpEntity<Map<String, Object>> request =
////                    new HttpEntity<>(body, headers);
////
////            ResponseEntity<String> response =
////                    restTemplate.postForEntity(apiUrl, request, String.class);
////
////            JsonNode root = objectMapper.readTree(response.getBody());
////            String rawText;
////
////            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
////                rawText = root.path("choices")
////                        .get(0)
////                        .path("message")
////                        .path("content")
////                        .asText();
////            } else {
////                rawText = root.path("candidates")
////                        .get(0)
////                        .path("content")
////                        .path("parts")
////                        .get(0)
////                        .path("text")
////                        .asText();
////            }
////
////            return extractJsonManually(rawText, isObject);
////
////        } catch (Exception e) {
////            e.printStackTrace();
////            return isObject ? "{}" : "[]"; // fail-safe
////        }
////    }
////
////    // ======================================================
////    // JSON EXTRACTOR (SAFETY NET)
////    // ======================================================
////    private String extractJsonManually(String text, boolean isObject) {
////        text = text.trim();
////        int start, end;
////
////        if (isObject) {
////            start = text.indexOf("{");
////            end = text.lastIndexOf("}");
////        } else {
////            start = text.indexOf("[");
////            end = text.lastIndexOf("]");
////        }
////
////        if (start != -1 && end != -1 && end > start) {
////            return text.substring(start, end + 1);
////        }
////
////        return text;
////    }
////}
//
//
//package com.conceptcraft.service;
//
//import com.conceptcraft.entity.InterviewQuestion;
//import com.fasterxml.jackson.core.type.TypeReference;
//import com.fasterxml.jackson.databind.JsonNode;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.http.*;
//import org.springframework.stereotype.Service;
//import org.springframework.web.client.RestTemplate;
//
//import java.util.*;
//
//@Service
//public class GeminiService {
//
//    @Value("${gemini.api.url}")
//    private String apiUrl;
//
//    @Value("${gemini.api.key}")
//    private String apiKey;
//
//    private final RestTemplate restTemplate = new RestTemplate();
//    private final ObjectMapper mapper = new ObjectMapper();
//
//    // ---------------- ROADMAP ----------------
//    public String generateRoadmap(String domain) {
//        String prompt =
//                "Create a learning roadmap for '" + domain + "'. " +
//                "Return ONLY JSON: { \"modules\": [{\"title\":\"\",\"topics\":[]}]}";
//        return callGemini(prompt, true);
//    }
//
//    // ---------------- SUB TOPICS ----------------
//    public String generateSubTopics(String topic) {
//        String prompt =
//                "Break '" + topic + "' into sub topics. Return ONLY JSON array.";
//        return callGemini(prompt, false);
//    }
//
//    // ---------------- CONTENT ----------------
//    public String generateTopicContent(String subTopic) {
//        String prompt =
//                "Explain '" + subTopic + "' for interviews. " +
//                "Return ONLY JSON with definition, explanation, codeExample, interviewQuestions.";
//        return callGemini(prompt, true);
//    }
//
//    // ---------------- GENERIC (🔥 IMPORTANT) ----------------
//    public String generateContent(String prompt) {
//        return callGemini(prompt, false);
//    }
//
//    // ---------------- CORE API CALL ----------------
//    private String callGemini(String prompt, boolean isObject) {
//        try {
//            HttpHeaders headers = new HttpHeaders();
//            headers.setContentType(MediaType.APPLICATION_JSON);
//            headers.set("x-goog-api-key", apiKey);
//
//            Map<String, Object> body = Map.of(
//                    "contents", List.of(
//                            Map.of("parts", List.of(Map.of("text", prompt)))
//                    )
//            );
//
//            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
//            ResponseEntity<String> response =
//                    restTemplate.postForEntity(apiUrl, request, String.class);
//
//            JsonNode root = mapper.readTree(response.getBody());
//            String text = root.path("candidates").get(0)
//                    .path("content").path("parts").get(0).path("text").asText();
//
//            return extractJson(text, isObject);
//
//        } catch (Exception e) {
//            return isObject ? "{}" : "";
//        }
//    }
//
//    private String extractJson(String text, boolean isObject) {
//        int start = isObject ? text.indexOf("{") : text.indexOf("[");
//        int end = isObject ? text.lastIndexOf("}") : text.lastIndexOf("]");
//        if (start >= 0 && end >= 0) {
//            return text.substring(start, end + 1);
//        }
//        return text;
//    }
//}
//

package com.conceptcraft.service;

import com.conceptcraft.entity.InterviewQuestion;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.url}")
    private String apiUrl;

    @Value("${gemini.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    // ======================================================
    // 1. GENERATE ROADMAP (MODULE + TOPICS ONLY)
    // ======================================================
//    public String generateRoadmap(String domain) {
//
//        String prompt =
//                "You are a senior software architect.\n\n" +
//                "Create a CLEAN and PRACTICAL learning roadmap for '" + domain + "'.\n\n" +
//                "Rules:\n" +
//                "1. Modules should be logical and ordered\n" +
//                "2. Each module should have 3–6 IMPORTANT topics only\n" +
//                "3. Avoid unnecessary or advanced topics\n" +
//                "4. Focus on what a fresher / junior developer MUST learn\n\n" +
//                "Return ONLY raw JSON.\n\n" +
//                "Structure:\n" +
//                "{ \"modules\": [ { \"title\": \"Module Name\", \"topics\": [\"Topic 1\", \"Topic 2\"] } ] }";
//
//        return callGemini(prompt, true);
//    }

 // ======================================================
 // 1. GENERATE ROADMAP (W3SCHOOLS STYLE MODULE + TOPICS)
 // ======================================================
 public String generateRoadmap(String domain) {

     String prompt =
         "You are creating a learning structure EXACTLY like W3Schools.\n\n" +

         "Generate a COMPLETE and WELL-ORGANIZED roadmap for:\n" +
         "'" + domain + "'.\n\n" +

         "VERY IMPORTANT RULES:\n" +
         "1. Follow W3Schools tutorial structure\n" +
         "2. Topics must be SMALL, PAGE-BASED, and SINGLE-CONCEPT\n" +
         "3. Do NOT merge multiple concepts into one topic\n" +
         "4. Beginner-first approach (zero knowledge assumed)\n" +
         "5. Cover the ENTIRE syllabus (nothing should be missing)\n" +
         "6. Topics count does NOT matter (completeness matters)\n" +
         "7. Modules should group related topics logically\n\n" +

         "EXAMPLE FOR CORE JAVA MODULE:\n" +
         "{\n" +
         "  \"title\": \"Core Java\",\n" +
         "  \"topics\": [\n" +
         "    \"Java Introduction\",\n" +
         "    \"Java Syntax\",\n" +
         "    \"Java Variables\",\n" +
         "    \"Java Data Types\",\n" +
         "    \"Java Operators\",\n" +
         "    \"Java Conditions\",\n" +
         "    \"Java Loops\",\n" +
         "    \"Java OOP Concepts\",\n" +
         "    \"Java Classes and Objects\",\n" +
         "    \"Java Constructors\",\n" +
         "    \"Java Inheritance\",\n" +
         "    \"Java Polymorphism\",\n" +
         "    \"Java Abstraction\",\n" +
         "    \"Java Interfaces\",\n" +
         "    \"Java Packages\",\n" +
         "    \"Java Access Modifiers\",\n" +
         "    \"Java Exception Handling\",\n" +
         "    \"Java File Handling\",\n" +
         "    \"Java Collections\",\n" +
         "    \"Java Streams\",\n" +
         "    \"Java Lambda Expressions\"\n" +
         "  ]\n" +
         "}\n\n" +

         "FINAL OUTPUT FORMAT (STRICT):\n" +
         "{ \"modules\": [ { \"title\": \"Module Name\", \"topics\": [\"Topic 1\", \"Topic 2\"] } ] }\n\n" +
         "Return ONLY raw JSON. No explanation.";

     return callGemini(prompt, true);
 }

    
// // ======================================================
// // 2. GENERATE SUB-TOPICS (COMPLETE + SYLLABUS STYLE ✅)
// // ======================================================
//
//    public String generateSubTopics(String topicName) {
//
//        String prompt =
//            "You are creating content exactly like W3Schools.\n\n" +
//
//            "Generate a STEP-BY-STEP learning list for the topic:\n" +
//            "'" + topicName + "'.\n\n" +
//
//            "VERY IMPORTANT RULES:\n" +
//            "1. Style must be EXACTLY like W3Schools\n" +
//            "2. Each subtopic should be short and lesson-based\n" +
//            "3. Beginner-first approach (assume zero knowledge)\n" +
//            "4. Cover the topic completely (no missing basics)\n" +
//            "5. Do NOT combine multiple concepts in one line\n" +
//            "6. Logical learning order (top to bottom)\n" +
//            "7. Avoid advanced internal JVM or optimization topics\n" +
//            "8. Total subtopics: 6 to 12 (like W3Schools pages)\n\n" +
//
//            "EXAMPLE OUTPUT (W3Schools Style):\n" +
//            "[\n" +
//            "  \"Java Program Structure\",\n" +
//            "  \"Java Keywords\",\n" +
//            "  \"Variables in Java\",\n" +
//            "  \"Primitive Data Types\",\n" +
//            "  \"Non-Primitive Data Types\",\n" +
//            "  \"Java Operators\",\n" +
//            "  \"If-Else Statements\",\n" +
//            "  \"Switch Statement\",\n" +
//            "  \"For Loop\",\n" +
//            "  \"While Loop\",\n" +
//            "  \"Do-While Loop\",\n" +
//            "  \"Type Casting\"\n" +
//            "]\n\n" +
//
//            "Return ONLY a raw JSON array of strings. No explanation.";
//
//        return callGemini(prompt, false);
//    }

    
 // ======================================================
 // 2. GENERATE SUB-TOPICS (W3SCHOOLS – COMPLETE)
 // ======================================================
 public String generateSubTopics(String topicName) {

     String prompt =
         "You are creating documentation EXACTLY like W3Schools.\n\n" +

         "Generate a COMPLETE and EXHAUSTIVE list of subtopics for:\n" +
         "'" + topicName + "'.\n\n" +

         "VERY IMPORTANT RULES:\n" +
         "1. Do NOT limit the number of subtopics\n" +
         "2. Include ALL beginner + intermediate concepts\n" +
         "3. Each subtopic should represent ONE lesson page\n" +
         "4. Follow W3Schools learning order\n" +
         "5. Do NOT merge multiple concepts into one line\n" +
         "6. Cover EVERYTHING required to master this topic\n\n" +

         "Example for 'OOP Concepts':\n" +
         "[\n" +
         "  \"Classes and Objects\",\n" +
         "  \"Constructors\",\n" +
         "  \"this Keyword\",\n" +
         "  \"Encapsulation\",\n" +
         "  \"Inheritance\",\n" +
         "  \"Method Overriding\",\n" +
         "  \"Method Overloading\",\n" +
         "  \"Polymorphism\",\n" +
         "  \"Abstraction\",\n" +
         "  \"Abstract Classes\",\n" +
         "  \"Interfaces\",\n" +
         "  \"Access Modifiers\",\n" +
         "  \"static Keyword\",\n" +
         "  \"final Keyword\"\n" +
         "]\n\n" +

         "Return ONLY raw JSON array. No explanation.";

     return callGemini(prompt, false);
 }

    
    
    // ======================================================
    // 3. GENERATE FULL TOPIC NOTES (DETAILED)
    // ======================================================
    public String generateTopicContent(String subTopicName) {

//        String prompt =
//                "You are a professional Java instructor teaching in a coaching class.\n\n" +
//                "Explain the topic: '" + subTopicName + "' clearly and deeply.\n\n" +
//                "Rules:\n" +
//                "1. Language: Simple English (Indian students)\n" +
//                "2. Explanation should be detailed but easy\n" +
//                "3. Code example must be beginner friendly\n" +
//                "4. Interview questions should be practical\n\n" +
//                "Return ONLY raw JSON. NO markdown.\n\n" +
//                "Structure:\n" +
//                "{\n" +
//                "  \"title\": \"Topic Name\",\n" +
//                "  \"definition\": \"Clear definition (4–6 lines)\",\n" +
//                "  \"whyUsed\": \"Why we use it (3–5 lines)\",\n" +
//                "  \"explanation\": \"Step-by-step explanation with real-life analogy\",\n" +
//                "  \"codeExample\": \"Java code example (multi-line)\",\n" +
//                "  \"interviewQuestions\": [\n" +
//                "    { \"question\": \"Question?\", \"answer\": \"Answer\" }\n" +
//                "  ]\n" +
//                "}";
    	
        String prompt =
                "You are a senior Java instructor and interview trainer.\n\n" +
                "Teach the topic: '" + subTopicName + "' in a structured and focused way.\n\n" +

                "STRICT RULES:\n" +
                "1. Explain ONLY this topic. Do NOT mix unrelated concepts.\n" +
                "2. Keep explanation clear and moderately detailed (not too long).\n" +
                "3. Avoid long real-life analogies.\n" +
                "4. Code example must demonstrate ONLY this topic.\n" +
                "5. Focus on what students must know for exams and interviews.\n" +
                "6. Interview answers must be written in a way a student can confidently speak.\n\n" +

                "Return ONLY raw JSON. NO markdown.\n\n" +

                "Structure:\n" +
                "{\n" +
                "  \"title\": \"Topic Name\",\n" +
                "  \"definition\": \"Clear definition (3-4 lines)\",\n" +
                "  \"whyUsed\": \"Where and why this topic is used in real projects (3-4 lines)\",\n" +
                "  \"importantPoints\": [\n" +
                "     \"Important concept 1\",\n" +
                "     \"Important concept 2\",\n" +
                "     \"Important concept 3\",\n" +
                "     \"Common mistake students make\"\n" +
                "  ],\n" +
                "  \"explanation\": \"Step-by-step explanation strictly related to this topic (medium length, no storytelling)\",\n" +
                "  \"codeExample\": \"Clean Java example focused only on this topic. Must compile independently.\",\n" +
                "  \"interviewQuestions\": [\n" +
                "    {\n" +
                "      \"question\": \"Commonly asked interview question\",\n" +
                "      \"answer\": \"Confident interview-style answer\"\n" +
                "    },\n" +
                "    {\n" +
                "      \"question\": \"One scenario-based question\",\n" +
                "      \"answer\": \"Clear practical answer\"\n" +
                "    }\n" +
                "  ]\n" +
                "}";

        return callGemini(prompt, true);
    }

    // ======================================================
    // 4. GENERATE INTERVIEW QUESTIONS (ARRAY)
    // ======================================================
    public List<InterviewQuestion> generateQuestions(
            String topic, String difficulty, int count) {

        String prompt = String.format(
                "Generate %d %s level interview questions about '%s'.\n\n" +
                "Rules:\n" +
                "1. Questions must be real interview style\n" +
                "2. Include clear answers\n" +
                "3. Mention companies where relevant\n\n" +
                "Return ONLY raw JSON array.\n\n" +
                "Structure:\n" +
                "[{\n" +
                "  \"questionText\": \"...\",\n" +
                "  \"answer\": \"...\",\n" +
                "  \"difficulty\": \"%s\",\n" +
                "  \"askedByCompanies\": [\"TCS\", \"Wipro\"],\n" +
                "  \"relatedTopics\": [\"...\"]\n" +
                "}]",
                count, difficulty, topic, difficulty
        );

        String jsonResponse = callGemini(prompt, false);

        try {
            return objectMapper.readValue(
                    jsonResponse,
                    new TypeReference<List<InterviewQuestion>>() {}
            );
        } catch (Exception e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    // ======================================================
    // 5. GENERIC CONTENT (Tutor / Lecture / Custom Prompt)
    // ======================================================
    public String generateContent(String prompt) {
        return callGemini(prompt, false);
    }

    // ======================================================
    // MAIN GEMINI API CALL
    // ======================================================
    private String callGemini(String prompt, boolean isObject) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
                headers.set("Authorization", "Bearer " + apiKey);
            } else {
                headers.set("x-goog-api-key", apiKey);
            }

            Map<String, Object> body = new HashMap<>();

            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
                body.put("model", "llama3-8b-8192");
                body.put("messages",
                        List.of(Map.of("role", "user", "content", prompt)));
            } else {
                body.put("contents",
                        List.of(Map.of("parts",
                                List.of(Map.of("text", prompt)))));
            }

            HttpEntity<Map<String, Object>> request =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.postForEntity(apiUrl, request, String.class);

            JsonNode root = objectMapper.readTree(response.getBody());
            String rawText;

            if (apiUrl.contains("groq") || apiUrl.contains("openai")) {
                rawText = root.path("choices")
                        .get(0)
                        .path("message")
                        .path("content")
                        .asText();
            } else {
                rawText = root.path("candidates")
                        .get(0)
                        .path("content")
                        .path("parts")
                        .get(0)
                        .path("text")
                        .asText();
            }

            return extractJsonManually(rawText, isObject);

        } catch (Exception e) {
            e.printStackTrace();
            return isObject ? "{}" : "[]";
        }
    }

    // ======================================================
    // JSON SAFETY EXTRACTOR
    // ======================================================
    private String extractJsonManually(String text, boolean isObject) {
        text = text.trim();
        int start, end;

        if (isObject) {
            start = text.indexOf("{");
            end = text.lastIndexOf("}");
        } else {
            start = text.indexOf("[");
            end = text.lastIndexOf("]");
        }

        if (start != -1 && end != -1 && end > start) {
            return text.substring(start, end + 1);
        }

        return text;
    }
}

