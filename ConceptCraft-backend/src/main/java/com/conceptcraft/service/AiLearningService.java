//////////////package com.conceptcraft.service;
//////////////
//////////////import com.conceptcraft.entity.*;
//////////////import com.conceptcraft.entity.Module;
//////////////import com.conceptcraft.repository.*;
//////////////import com.fasterxml.jackson.databind.JsonNode;
//////////////import com.fasterxml.jackson.databind.ObjectMapper;
//////////////import org.springframework.beans.factory.annotation.Autowired;
//////////////import org.springframework.stereotype.Service;
//////////////import org.springframework.transaction.annotation.Transactional;
//////////////
//////////////import java.util.ArrayList;
//////////////import java.util.List;
//////////////import java.util.Optional;
//////////////
//////////////@Service
//////////////public class AiLearningService {
//////////////
//////////////    @Autowired private LearningPathRepository pathRepo;
//////////////    @Autowired private TopicRepository topicRepo;
//////////////    @Autowired private SubTopicRepository subTopicRepo;
//////////////    @Autowired private GeminiService geminiService;
//////////////
//////////////    // 1. GET ROADMAP (Smart Caching)
//////////////    @Transactional
//////////////    public LearningPath getOrGenerateRoadmap(String domain) {
//////////////        // Step A: Check Database
//////////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
//////////////        if (existing.isPresent()) {
//////////////            return existing.get();
//////////////        }
//////////////
//////////////        // Step B: Ask AI
//////////////        String jsonResponse = geminiService.generateRoadmap(domain);
//////////////        
//////////////        // Step C: Save to Database (Parsing JSON to Entities)
//////////////        LearningPath path = new LearningPath();
//////////////        path.setDomain(domain);
//////////////        
//////////////        try {
//////////////            ObjectMapper mapper = new tools.jackson.databind.ObjectMapper();
//////////////            JsonNode root = mapper.readTree(jsonResponse);
//////////////            List<Module> modules = new ArrayList<>();
//////////////
//////////////            for (JsonNode mNode : root.path("modules")) {
//////////////                Module module = new Module();
//////////////                module.setTitle(mNode.path("title").asText());
//////////////                module.setLearningPath(path);
//////////////
//////////////                List<Topic> topics = new ArrayList<>();
//////////////                for (JsonNode tNode : mNode.path("topics")) {
//////////////                    Topic topic = new Topic();
//////////////                    topic.setTitle(tNode.asText());
//////////////                    topic.setModule(module);
//////////////                    topics.add(topic);
//////////////                }
//////////////                module.setTopics(topics);
//////////////                modules.add(module);
//////////////            }
//////////////            path.setModules(modules);
//////////////            return pathRepo.save(path); // Save entire hierarchy
//////////////        } catch (Exception e) {
//////////////            throw new RuntimeException("Error parsing AI Roadmap", e);
//////////////        }
//////////////    }
//////////////
//////////////    // 2. EXPAND TOPIC (OOPs -> List of Class, Object, etc.)
//////////////    @Transactional
//////////////    public List<SubTopic> getSubTopics(Long topicId) {
//////////////        Topic topic = topicRepo.findById(topicId).orElseThrow();
//////////////
//////////////        // Check if we already fetched subtopics
//////////////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
//////////////            return topic.getSubTopics();
//////////////        }
//////////////
//////////////        // Ask AI to break down the topic
//////////////        String prompt = "List the core sub-concepts of '" + topic.getTitle() + "' in Java. " +
//////////////                "Return ONLY a JSON array of strings. Example: [\"Class\", \"Object\", \"Inheritance\"]";
//////////////        
//////////////        String jsonArray = geminiService.callGemini(prompt); // Need to expose callGemini or make a new method
//////////////
//////////////        try {
//////////////            ObjectMapper mapper = new ObjectMapper();
//////////////            JsonNode root = mapper.readTree(jsonArray);
//////////////            List<SubTopic> subTopics = new ArrayList<>();
//////////////
//////////////            if (root.isArray()) {
//////////////                for (JsonNode node : root) {
//////////////                    SubTopic sub = new SubTopic();
//////////////                    sub.setTitle(node.asText());
//////////////                    sub.setTopic(topic);
//////////////                    subTopics.add(sub);
//////////////                }
//////////////            }
//////////////            topic.setSubTopics(subTopics);
//////////////            topicRepo.save(topic); // Save to DB
//////////////            return subTopics;
//////////////        } catch (Exception e) {
//////////////            throw new RuntimeException("Error expanding topic", e);
//////////////        }
//////////////    }
//////////////
//////////////    // 3. GET CONTENT (Click "Polymorphism" -> Get Details)
//////////////    @Transactional
//////////////    public SubTopic getContent(Long subTopicId) {
//////////////        SubTopic subTopic = subTopicRepo.findById(subTopicId).orElseThrow();
//////////////
//////////////        // Check if content already exists
//////////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
//////////////            return subTopic;
//////////////        }
//////////////
//////////////        // Ask AI for detailed content
//////////////        String content = geminiService.generateTopicContent(subTopic.getTitle());
//////////////        subTopic.setContentJson(content);
//////////////        return subTopicRepo.save(subTopic); // Save to DB
//////////////    }
//////////////}
////////////
////////////package com.conceptcraft.service;
////////////
////////////import com.conceptcraft.entity.*;
////////////import com.conceptcraft.entity.Module;
////////////import com.conceptcraft.repository.*;
////////////import com.fasterxml.jackson.databind.JsonNode;
////////////import com.fasterxml.jackson.databind.ObjectMapper;
////////////import org.springframework.beans.factory.annotation.Autowired;
////////////import org.springframework.stereotype.Service;
////////////import org.springframework.transaction.annotation.Transactional;
////////////
////////////import java.util.ArrayList;
////////////import java.util.List;
////////////import java.util.Optional;
////////////
////////////@Service
////////////public class AiLearningService {
////////////
////////////    @Autowired
////////////    private LearningPathRepository pathRepo;
////////////
////////////    @Autowired
////////////    private TopicRepository topicRepo;
////////////
////////////    @Autowired
////////////    private SubTopicRepository subTopicRepo;
////////////
////////////    @Autowired
////////////    private GeminiService geminiService;
////////////
////////////    // Helper for JSON Parsing
////////////    private final ObjectMapper mapper = new ObjectMapper();
////////////
////////////    /**
////////////     * 1. GET or GENERATE ROADMAP
////////////     * Workflow: User searches "Java" -> Check DB -> If missing, Ask AI -> Save -> Return
////////////     */
//////////////    @Transactional
//////////////    public LearningPath getOrGenerateRoadmap(String domain) {
//////////////        // Step A: Check Database first
//////////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
//////////////        if (existing.isPresent()) {
//////////////            return existing.get();
//////////////        }
//////////////
//////////////        // Step B: Ask Gemini AI
//////////////        // Returns JSON: { "modules": [ { "title": "Core Java", "topics": ["OOP", "Threads"] } ] }
//////////////        String jsonResponse = geminiService.generateRoadmap(domain);
//////////////
//////////////        // Step C: Parse JSON and Save to Database
//////////////        LearningPath path = new LearningPath();
//////////////        path.setDomain(domain);
//////////////
//////////////        try {
//////////////            JsonNode root = mapper.readTree(jsonResponse);
//////////////            List<Module> modules = new ArrayList<>();
//////////////
//////////////            if (root.has("modules")) {
//////////////                for (JsonNode mNode : root.get("modules")) {
//////////////                    Module module = new Module();
//////////////                    module.setTitle(mNode.path("title").asText());
//////////////                    module.setLearningPath(path);
//////////////
//////////////                    List<Topic> topics = new ArrayList<>();
//////////////                    if (mNode.has("topics")) {
//////////////                        for (JsonNode tNode : mNode.get("topics")) {
//////////////                            Topic topic = new Topic();
//////////////                            topic.setTitle(tNode.asText());
//////////////                            topic.setModule(module);
//////////////                            topics.add(topic);
//////////////                        }
//////////////                    }
//////////////                    module.setTopics(topics);
//////////////                    modules.add(module);
//////////////                }
//////////////            }
//////////////            path.setModules(modules);
//////////////            
//////////////            // Save the entire structure (Cascade will save Modules and Topics)
//////////////            return pathRepo.save(path);
//////////////
//////////////        } catch (Exception e) {
//////////////            e.printStackTrace();
//////////////            throw new RuntimeException("Failed to parse AI Roadmap. Raw JSON: " + jsonResponse);
//////////////        }
//////////////    }
////////////    
////////////    @Transactional
////////////    public LearningPath getOrGenerateRoadmap(String domain) {
////////////        // Step A: Check Database
////////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
////////////        if (existing.isPresent()) {
////////////            return existing.get();
////////////        }
////////////
////////////        // Step B: Ask AI
////////////        String jsonResponse = geminiService.generateRoadmap(domain);
////////////
////////////        // Step C: Parse and Save
////////////        LearningPath path = new LearningPath();
////////////        path.setDomain(domain);
////////////
////////////        try {
////////////            JsonNode root = mapper.readTree(jsonResponse);
////////////            List<Module> modules = new ArrayList<>();
////////////
////////////            if (root.has("modules")) {
////////////                int orderCounter = 1; // <--- 1. Initialize Counter
////////////
////////////                for (JsonNode mNode : root.get("modules")) {
////////////                    Module module = new Module();
////////////                    module.setTitle(mNode.path("title").asText());
////////////                    module.setSequenceOrder(orderCounter++); // <--- 2. Set Order & Increment
////////////                    module.setLearningPath(path);
////////////
////////////                    List<Topic> topics = new ArrayList<>();
////////////                    if (mNode.has("topics")) {
////////////                        for (JsonNode tNode : mNode.get("topics")) {
////////////                            Topic topic = new Topic();
////////////                            topic.setTitle(tNode.asText());
////////////                            topic.setModule(module);
////////////                            topics.add(topic);
////////////                        }
////////////                    }
////////////                    module.setTopics(topics);
////////////                    modules.add(module);
////////////                }
////////////            }
////////////            path.setModules(modules);
////////////            return pathRepo.save(path);
////////////
////////////        } catch (Exception e) {
////////////            e.printStackTrace();
////////////            throw new RuntimeException("Failed to parse AI Roadmap.");
////////////        }
////////////    }
////////////
////////////    /**
////////////     * 2. GET SUB-TOPICS (Expand Logic)
////////////     * Workflow: User clicks "OOPs" -> Check DB for subtopics -> If empty, Ask AI -> Save -> Return
////////////     */
////////////    @Transactional
////////////    public List<SubTopic> getSubTopics(Long topicId) {
////////////        Topic topic = topicRepo.findById(topicId)
////////////                .orElseThrow(() -> new RuntimeException("Topic not found with ID: " + topicId));
////////////
////////////        // Step A: Check if we already have sub-topics in DB
////////////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
////////////            return topic.getSubTopics();
////////////        }
////////////
////////////        // Step B: Ask Gemini AI
////////////        // Returns JSON Array: ["Class", "Object", "Inheritance", "Polymorphism"]
////////////        String jsonArray = geminiService.generateSubTopics(topic.getTitle());
////////////
////////////        // Step C: Parse and Save
////////////        try {
////////////            JsonNode root = mapper.readTree(jsonArray);
////////////            List<SubTopic> newSubTopics = new ArrayList<>();
////////////
////////////            if (root.isArray()) {
////////////                for (JsonNode node : root) {
////////////                    SubTopic sub = new SubTopic();
////////////                    sub.setTitle(node.asText());
////////////                    sub.setTopic(topic);
////////////                    // Content is null for now, will be fetched when clicked
////////////                    newSubTopics.add(sub);
////////////                }
////////////            }
////////////
////////////            topic.setSubTopics(newSubTopics);
////////////            topicRepo.save(topic); // Updates the topic with new children
////////////            return newSubTopics;
////////////
////////////        } catch (Exception e) {
////////////            e.printStackTrace();
////////////            throw new RuntimeException("Failed to expand topic. Raw JSON: " + jsonArray);
////////////        }
////////////    }
////////////
////////////    /**
////////////     * 3. GET CONTENT (Deep Dive)
////////////     * Workflow: User clicks "Polymorphism" -> Check DB for content -> If null, Ask AI -> Save -> Return
////////////     */
//////////////    @Transactional
//////////////    public SubTopic getContent(Long subTopicId) {
//////////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
//////////////                .orElseThrow(() -> new RuntimeException("SubTopic not found with ID: " + subTopicId));
//////////////
//////////////        // Step A: Check if content is already cached
//////////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
//////////////            return subTopic;
//////////////        }
//////////////
//////////////        // Step B: Ask Gemini AI for detailed explanation
//////////////        // Returns JSON Object with definition, example, code, etc.
//////////////        String contentJson = geminiService.generateTopicContent(subTopic.getTitle());
//////////////
//////////////        // Step C: Save raw JSON string to DB
//////////////        subTopic.setContentJson(contentJson);
//////////////        return subTopicRepo.save(subTopic);
//////////////    }
//////////////}
////////////    
////////////    @Transactional
////////////    public SubTopic getContent(Long subTopicId) {
////////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
////////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////////////
////////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
////////////            return subTopic;
////////////        }
////////////
////////////        String contentJson = geminiService.generateTopicContent(subTopic.getTitle());
////////////
////////////        // --- ADD THIS CHECK ---
////////////        // If AI returns an error, DO NOT save it to DB. Throw error instead.
////////////        if (contentJson.contains("\"error\"") || contentJson.contains("503 Service Unavailable")) {
////////////             throw new RuntimeException("AI Busy. Please try clicking again in a moment.");
////////////        }
////////////        // ----------------------
////////////
////////////        subTopic.setContentJson(contentJson);
////////////        return subTopicRepo.save(subTopic);
////////////    }
////////////}
//////////
////////////package com.conceptcraft.service;
////////////
////////////import com.conceptcraft.entity.*;
////////////import com.conceptcraft.entity.Module;
////////////import com.conceptcraft.repository.*;
////////////import com.fasterxml.jackson.databind.JsonNode;
////////////import com.fasterxml.jackson.databind.ObjectMapper;
////////////import org.springframework.beans.factory.annotation.Autowired;
////////////import org.springframework.stereotype.Service;
////////////import org.springframework.transaction.annotation.Transactional;
////////////
////////////import java.util.ArrayList;
////////////import java.util.List;
////////////import java.util.Optional;
////////////
////////////@Service
////////////public class AiLearningService {
////////////
////////////    @Autowired
////////////    private LearningPathRepository pathRepo;
////////////
////////////    @Autowired
////////////    private TopicRepository topicRepo;
////////////
////////////    @Autowired
////////////    private SubTopicRepository subTopicRepo;
////////////
////////////    @Autowired
////////////    private GeminiService geminiService;
////////////
////////////    // Jackson ObjectMapper for JSON parsing
////////////    private final ObjectMapper mapper = new ObjectMapper();
////////////
////////////    /**
////////////     * 1. GET or GENERATE ROADMAP
////////////     * - Checks Database first.
////////////     * - If not found, asks AI, parses JSON, sets sequence order, and saves to DB.
////////////     */
////////////    @Transactional
////////////    public LearningPath getOrGenerateRoadmap(String domain) {
////////////        // Step A: Check Database
////////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
////////////        if (existing.isPresent()) {
////////////            return existing.get();
////////////        }
////////////
////////////        // Step B: Ask Gemini AI
////////////        String jsonResponse = geminiService.generateRoadmap(domain);
////////////
////////////        // Step C: Parse and Save
////////////        LearningPath path = new LearningPath();
////////////        path.setDomain(domain);
////////////
////////////        try {
////////////            JsonNode root = mapper.readTree(jsonResponse);
////////////            List<Module> modules = new ArrayList<>();
////////////
////////////            if (root.has("modules")) {
////////////                int orderCounter = 1; // Counter for sorting modules
////////////
////////////                for (JsonNode mNode : root.get("modules")) {
////////////                    Module module = new Module();
////////////                    module.setTitle(mNode.path("title").asText());
////////////                    module.setSequenceOrder(orderCounter++); // Set 1, 2, 3...
////////////                    module.setLearningPath(path);
////////////
////////////                    List<Topic> topics = new ArrayList<>();
////////////                    if (mNode.has("topics")) {
////////////                        for (JsonNode tNode : mNode.get("topics")) {
////////////                            Topic topic = new Topic();
////////////                            topic.setTitle(tNode.asText());
////////////                            topic.setModule(module);
////////////                            topics.add(topic);
////////////                        }
////////////                    }
////////////                    module.setTopics(topics);
////////////                    modules.add(module);
////////////                }
////////////            }
////////////            path.setModules(modules);
////////////            return pathRepo.save(path);
////////////
////////////        } catch (Exception e) {
////////////            e.printStackTrace();
////////////            throw new RuntimeException("Failed to parse AI Roadmap. Raw JSON: " + jsonResponse);
////////////        }
////////////    }
////////////
////////////    /**
////////////     * 2. EXPAND TOPIC (Get Sub-Topics)
////////////     * - User clicks "OOPs" -> Returns ["Class", "Object", "Inheritance"]
////////////     */
////////////    @Transactional
////////////    public List<SubTopic> getSubTopics(Long topicId) {
////////////        Topic topic = topicRepo.findById(topicId)
////////////                .orElseThrow(() -> new RuntimeException("Topic not found with ID: " + topicId));
////////////
////////////        // Step A: Check if DB already has sub-topics
////////////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
////////////            return topic.getSubTopics();
////////////        }
////////////
////////////        // Step B: Ask AI
////////////        String jsonArray = geminiService.generateSubTopics(topic.getTitle());
////////////
////////////        // Step C: Parse and Save
////////////        try {
////////////            JsonNode root = mapper.readTree(jsonArray);
////////////            List<SubTopic> newSubTopics = new ArrayList<>();
////////////
////////////            if (root.isArray()) {
////////////                for (JsonNode node : root) {
////////////                    SubTopic sub = new SubTopic();
////////////                    sub.setTitle(node.asText());
////////////                    sub.setTopic(topic);
////////////                    // Content is null initially
////////////                    newSubTopics.add(sub);
////////////                }
////////////            }
////////////
////////////            topic.setSubTopics(newSubTopics);
////////////            topicRepo.save(topic); // Updates topic with new children
////////////            return newSubTopics;
////////////
////////////        } catch (Exception e) {
////////////            e.printStackTrace();
////////////            // Don't crash entirely, just return empty list or throw specific error
////////////            throw new RuntimeException("Failed to expand topic. AI returned invalid JSON.");
////////////        }
////////////    }
////////////
////////////    /**
////////////     * 3. GET CONTENT (Deep Dive)
////////////     * - Fetches definitions, code examples, etc.
////////////     * - Includes ERROR GUARD to prevent saving "429 Quota" messages to DB.
////////////     */
////////////    @Transactional
////////////    public SubTopic getContent(Long subTopicId) {
////////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
////////////                .orElseThrow(() -> new RuntimeException("SubTopic not found with ID: " + subTopicId));
////////////
////////////        // Step A: Check if content is already cached
////////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
////////////            return subTopic;
////////////        }
////////////
////////////        // Step B: Ask AI
////////////        String contentJson = geminiService.generateTopicContent(subTopic.getTitle());
////////////
////////////        // --- ERROR GUARD (CRITICAL) ---
////////////        // If AI returns an error message, throw exception immediately.
////////////        // DO NOT SAVE THIS TO THE DATABASE.
////////////        if (contentJson.toLowerCase().contains("\"error\"") || 
////////////            contentJson.contains("429") || 
////////////            contentJson.contains("Quota") || 
////////////            contentJson.contains("Service Unavailable")) {
////////////            
////////////            throw new RuntimeException("AI Service is busy or quota exceeded. Please try again later. Response: " + contentJson);
////////////        }
////////////        // ------------------------------
////////////
////////////        // Step C: Save valid content
////////////        subTopic.setContentJson(contentJson);
////////////        return subTopicRepo.save(subTopic);
////////////    }
////////////
////////////    /**
////////////     * 4. CLEAR CONTENT (For Retry Feature)
////////////     * - Called by the "Delete & Retry" button on Frontend.
////////////     * - Resets content to null so the system fetches fresh data next time.
////////////     */
////////////    @Transactional
////////////    public void clearSubTopicContent(Long subTopicId) {
////////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
////////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////////////        
////////////        subTopic.setContentJson(null);
////////////        subTopicRepo.save(subTopic);
////////////    }
////////////}
//////////
//////////package com.conceptcraft.service;
//////////
//////////import com.conceptcraft.entity.*;
//////////import com.conceptcraft.entity.Module;
//////////import com.conceptcraft.repository.*;
//////////import com.fasterxml.jackson.databind.JsonNode;
//////////import com.fasterxml.jackson.databind.ObjectMapper;
//////////import org.springframework.beans.factory.annotation.Autowired;
//////////import org.springframework.stereotype.Service;
//////////import org.springframework.transaction.annotation.Transactional;
//////////
//////////import java.util.ArrayList;
//////////import java.util.List;
//////////import java.util.Optional;
//////////
//////////@Service
//////////public class AiLearningService {
//////////
//////////    @Autowired
//////////    private LearningPathRepository pathRepo;
//////////
//////////    @Autowired
//////////    private TopicRepository topicRepo;
//////////
//////////    @Autowired
//////////    private SubTopicRepository subTopicRepo;
//////////
//////////    @Autowired
//////////    private GeminiService geminiService;
//////////
//////////    private final ObjectMapper mapper = new ObjectMapper();
//////////
//////////    /**
//////////     * 1. GET or GENERATE ROADMAP
//////////     */
//////////    @Transactional
//////////    public LearningPath getOrGenerateRoadmap(String domain) {
//////////        // Step A: Check Database
//////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
//////////        if (existing.isPresent()) {
//////////            return existing.get();
//////////        }
//////////
//////////        // Step B: Ask AI
//////////        String jsonResponse = geminiService.generateRoadmap(domain);
//////////
//////////        // ✅ SAFETY CHECK: If AI returned an error, stop here!
//////////        if (isValidError(jsonResponse)) {
//////////            throw new RuntimeException("AI Error: " + jsonResponse);
//////////        }
//////////
//////////        // Step C: Parse and Save
//////////        LearningPath path = new LearningPath();
//////////        path.setDomain(domain);
//////////
//////////        try {
//////////            JsonNode root = mapper.readTree(jsonResponse);
//////////            List<Module> modules = new ArrayList<>();
//////////
//////////            if (root.has("modules")) {
//////////                int orderCounter = 1;
//////////
//////////                for (JsonNode mNode : root.get("modules")) {
//////////                    Module module = new Module();
//////////                    module.setTitle(mNode.path("title").asText());
//////////                    module.setSequenceOrder(orderCounter++);
//////////                    module.setLearningPath(path);
//////////
//////////                    List<Topic> topics = new ArrayList<>();
//////////                    if (mNode.has("topics")) {
//////////                        for (JsonNode tNode : mNode.get("topics")) {
//////////                            Topic topic = new Topic();
//////////                            topic.setTitle(tNode.asText());
//////////                            topic.setModule(module);
//////////                            topics.add(topic);
//////////                        }
//////////                    }
//////////                    module.setTopics(topics);
//////////                    modules.add(module);
//////////                }
//////////            }
//////////            path.setModules(modules);
//////////            return pathRepo.save(path);
//////////
//////////        } catch (Exception e) {
//////////            e.printStackTrace();
//////////            throw new RuntimeException("Failed to parse AI Roadmap. Raw JSON: " + jsonResponse);
//////////        }
//////////    }
//////////
//////////    /**
//////////     * 2. EXPAND TOPIC (Get Sub-Topics)
//////////     */
//////////    @Transactional
//////////    public List<SubTopic> getSubTopics(Long topicId) {
//////////        Topic topic = topicRepo.findById(topicId)
//////////                .orElseThrow(() -> new RuntimeException("Topic not found"));
//////////
//////////        // Step A: Check DB
//////////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
//////////            return topic.getSubTopics();
//////////        }
//////////
//////////        // Step B: Ask AI
//////////        String jsonResponse = geminiService.generateSubTopics(topic.getTitle());
//////////
//////////        // ✅ SAFETY CHECK: Stop if error
//////////        if (isValidError(jsonResponse)) {
//////////            throw new RuntimeException("AI Error during expansion: " + jsonResponse);
//////////        }
//////////
//////////        // Step C: Parse
//////////        try {
//////////            JsonNode root = mapper.readTree(jsonResponse);
//////////            List<SubTopic> newSubTopics = new ArrayList<>();
//////////
//////////            if (root.isArray()) {
//////////                for (JsonNode node : root) {
//////////                    SubTopic sub = new SubTopic();
//////////                    sub.setTitle(node.asText());
//////////                    sub.setTopic(topic);
//////////                    newSubTopics.add(sub);
//////////                }
//////////            }
//////////
//////////            topic.setSubTopics(newSubTopics);
//////////            topicRepo.save(topic);
//////////            return newSubTopics;
//////////
//////////        } catch (Exception e) {
//////////            e.printStackTrace();
//////////            throw new RuntimeException("Failed to expand topic. Response was: " + jsonResponse);
//////////        }
//////////    }
//////////
//////////    /**
//////////     * 3. GET CONTENT (Deep Dive)
//////////     */
//////////    @Transactional
//////////    public SubTopic getContent(Long subTopicId) {
//////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
//////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//////////
//////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
//////////            return subTopic;
//////////        }
//////////
//////////        String contentJson = geminiService.generateTopicContent(subTopic.getTitle());
//////////
//////////        // ✅ SAFETY CHECK: If error, THROW exception (don't save garbage to DB)
//////////        if (isValidError(contentJson)) {
//////////            throw new RuntimeException("AI Service Error: " + contentJson);
//////////        }
//////////
//////////        subTopic.setContentJson(contentJson);
//////////        return subTopicRepo.save(subTopic);
//////////    }
//////////
//////////    /**
//////////     * 4. CLEAR CONTENT (Retry Logic)
//////////     */
//////////    @Transactional
//////////    public void clearSubTopicContent(Long subTopicId) {
//////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
//////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//////////        
//////////        subTopic.setContentJson(null);
//////////        subTopicRepo.save(subTopic);
//////////    }
//////////
//////////    // --- Helper to detect error messages ---
////////// // --- Helper to detect REAL error messages ---
//////////    private boolean isValidError(String json) {
//////////        if (json == null || json.trim().isEmpty()) return true;
//////////
//////////        String trimmed = json.trim();
//////////        
//////////        // 1. CRITICAL FIX: If it starts with '[', it is a List of Topics.
//////////        // Even if the list contains text like "404 Error", it is VALID data.
//////////        if (trimmed.startsWith("[")) {
//////////            return false; // NOT an error, let it pass!
//////////        }
//////////
//////////        // 2. Check for actual API Error JSON objects
//////////        String lower = trimmed.toLowerCase();
//////////        
//////////        // It is an error ONLY if it has specific JSON error keys
//////////        boolean isRealError = lower.contains("\"error\":") || 
//////////                              lower.contains("\"code\": 429") ||
//////////                              lower.contains("quota exceeded") || 
//////////                              lower.contains("service unavailable");
//////////
//////////        return isRealError;
//////////    }
//////////    
////////// // 5. GET ALL SAVED PATHS (For Dashboard "Continue Learning")
//////////    public List<LearningPath> getAllSavedPaths() {
//////////        return pathRepo.findAll(); 
//////////    }
//////////    
////////// // 🟢 MAKE SURE YOU HAVE THIS IMPORTED AT THE TOP
//////////    // import com.conceptcraft.service.AiService; 
//////////    
//////////    // Check if you are using 'geminiService' or 'aiService'. 
//////////    // I am assuming 'geminiService' refers to your AiService class.
//////////
//////////    /**
//////////     * 6. GENERATE VIDEO LECTURE SCRIPT
//////////     * Creates a spoken script for the AI Tutor.
//////////     */
//////////    public String generateLectureScript(String moduleName, List<String> topics) {
//////////        
//////////        // 1. Construct the Prompt
//////////        StringBuilder prompt = new StringBuilder();
//////////        prompt.append("Act as a professional, friendly tutor. ");
//////////        prompt.append("I need a continuous spoken lecture script for the module: '").append(moduleName).append("'.\n\n");
//////////        
//////////        prompt.append("Cover these topics in a logical flow, connecting them like a story (Do not speak out the topic names as headings, just flow into them): ")
//////////              .append(topics.toString()).append(".\n\n");
//////////              
//////////        prompt.append("Rules:\n");
//////////        prompt.append("1. Language: Hinglish (Hindi + English mix) for Indian students.\n");
//////////        prompt.append("2. Style: Engaging, easy to understand, like a real classroom teacher.\n");
//////////        prompt.append("3. Format: Write in full paragraphs only. NO bullet points, NO markdown, NO special characters like ** or ##. Just plain text to be read by TTS.\n");
//////////        prompt.append("4. Length: Keep it concise (approx 150-200 words).\n");
//////////        prompt.append("5. Start with: 'Hello students, welcome to the module on " + moduleName + "...'\n");
//////////
//////////        // 2. Call the AI Service
//////////        // Note: Use the new public method we created in Step 1
//////////        return geminiService.generateTopicContent(prompt.toString()); 
//////////    }
//////////}
////////
////////package com.conceptcraft.service;
////////
////////import com.conceptcraft.entity.*;
////////import com.conceptcraft.entity.Module;
////////import com.conceptcraft.repository.*;
////////import com.fasterxml.jackson.databind.JsonNode;
////////import com.fasterxml.jackson.databind.ObjectMapper;
////////import org.springframework.beans.factory.annotation.Autowired;
////////import org.springframework.stereotype.Service;
////////import org.springframework.transaction.annotation.Transactional;
////////
////////import java.util.ArrayList;
////////import java.util.List;
////////import java.util.Optional;
////////
////////@Service
////////public class AiLearningService {
////////
////////    @Autowired
////////    private LearningPathRepository pathRepo;
////////
////////    @Autowired
////////    private TopicRepository topicRepo;
////////
////////    @Autowired
////////    private SubTopicRepository subTopicRepo;
////////
////////    @Autowired
////////    private GeminiService geminiService;
////////
////////    private final ObjectMapper mapper = new ObjectMapper();
////////
////////    // =====================================================
////////    // 1. GET OR GENERATE ROADMAP
////////    // =====================================================
////////    @Transactional
////////    public LearningPath getOrGenerateRoadmap(String domain) {
////////
////////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
////////        if (existing.isPresent()) {
////////            return existing.get();
////////        }
////////
////////        String jsonResponse = geminiService.generateRoadmap(domain);
////////
////////        if (isValidError(jsonResponse)) {
////////            throw new RuntimeException("AI Error: " + jsonResponse);
////////        }
////////
////////        LearningPath path = new LearningPath();
////////        path.setDomain(domain);
////////
////////        try {
////////            JsonNode root = mapper.readTree(jsonResponse);
////////            List<Module> modules = new ArrayList<>();
////////
////////            if (root.has("modules")) {
////////                int orderCounter = 1;
////////
////////                for (JsonNode mNode : root.get("modules")) {
////////                    Module module = new Module();
////////                    module.setTitle(mNode.path("title").asText());
////////                    module.setSequenceOrder(orderCounter++);
////////                    module.setLearningPath(path);
////////
////////                    List<Topic> topics = new ArrayList<>();
////////                    if (mNode.has("topics")) {
////////                        for (JsonNode tNode : mNode.get("topics")) {
////////                            Topic topic = new Topic();
////////                            topic.setTitle(tNode.asText());
////////                            topic.setModule(module);
////////                            topics.add(topic);
////////                        }
////////                    }
////////
////////                    module.setTopics(topics);
////////                    modules.add(module);
////////                }
////////            }
////////
////////            path.setModules(modules);
////////            return pathRepo.save(path);
////////
////////        } catch (Exception e) {
////////            throw new RuntimeException("Failed to parse roadmap JSON");
////////        }
////////    }
////////
////////    // =====================================================
////////    // 2. GET SUB TOPICS
////////    // =====================================================
////////    @Transactional
////////    public List<SubTopic> getSubTopics(Long topicId) {
////////
////////        Topic topic = topicRepo.findById(topicId)
////////                .orElseThrow(() -> new RuntimeException("Topic not found"));
////////
////////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
////////            return topic.getSubTopics();
////////        }
////////
////////        String jsonResponse = geminiService.generateSubTopics(topic.getTitle());
////////
////////        try {
////////            JsonNode root = mapper.readTree(jsonResponse);
////////            List<SubTopic> subTopics = new ArrayList<>();
////////
////////            if (root.isArray()) {
////////                for (JsonNode node : root) {
////////                    SubTopic sub = new SubTopic();
////////                    sub.setTitle(node.asText());
////////                    sub.setTopic(topic);
////////                    subTopics.add(sub);
////////                }
////////            }
////////
////////            topic.setSubTopics(subTopics);
////////            topicRepo.save(topic);
////////            return subTopics;
////////
////////        } catch (Exception e) {
////////            throw new RuntimeException("Failed to parse subtopics");
////////        }
////////    }
////////
////////    // =====================================================
////////    // 3. GET CONTENT
////////    // =====================================================
////////    @Transactional
////////    public SubTopic getContent(Long subTopicId) {
////////
////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////////
////////        if (subTopic.getContentJson() != null && !subTopic.getContentJson().isEmpty()) {
////////            return subTopic;
////////        }
////////
////////        String contentJson = geminiService.generateTopicContent(subTopic.getTitle());
////////
////////        if (isValidError(contentJson)) {
////////            throw new RuntimeException("AI Error");
////////        }
////////
////////        subTopic.setContentJson(contentJson);
////////        return subTopicRepo.save(subTopic);
////////    }
////////
////////    // =====================================================
////////    // 4. CLEAR CONTENT
////////    // =====================================================
////////    @Transactional
////////    public void clearSubTopicContent(Long subTopicId) {
////////        SubTopic subTopic = subTopicRepo.findById(subTopicId)
////////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////////        subTopic.setContentJson(null);
////////        subTopicRepo.save(subTopic);
////////    }
////////
////////    // =====================================================
////////    // 5. GET ALL SAVED PATHS
////////    // =====================================================
////////    public List<LearningPath> getAllSavedPaths() {
////////        return pathRepo.findAll();
////////    }
////////
////////    // =====================================================
////////    // 6. 🚀 FAST VIDEO LECTURE SCRIPT (FIXED)
////////    // =====================================================
////////    public String generateLectureScript(String moduleName, List<String> topics) {
////////
////////        String prompt =
////////                "You are a friendly Indian teacher. " +
////////                "Explain the module '" + moduleName + "' in a SPOKEN way. " +
////////                "Topics: " + topics + ". " +
////////                "Use Hinglish. " +
////////                "Keep it SHORT (80-100 words). " +
////////                "Plain text only. No JSON. No headings.";
////////
////////        // 🔥 IMPORTANT FIX
////////        return geminiService.generateContent(prompt);
////////    }
////////
////////    // =====================================================
////////    // ERROR CHECK
////////    // =====================================================
////////    private boolean isValidError(String json) {
////////        if (json == null || json.trim().isEmpty()) return true;
////////        String lower = json.toLowerCase();
////////        return lower.contains("error") || lower.contains("quota");
////////    }
////////}
//////
//////
//////package com.conceptcraft.service;
//////
//////import com.conceptcraft.entity.*;
//////import com.conceptcraft.entity.Module;
//////import com.conceptcraft.repository.*;
//////import com.fasterxml.jackson.databind.JsonNode;
//////import com.fasterxml.jackson.databind.ObjectMapper;
//////import org.springframework.beans.factory.annotation.Autowired;
//////import org.springframework.stereotype.Service;
//////import org.springframework.transaction.annotation.Transactional;
//////
//////import java.util.ArrayList;
//////import java.util.List;
//////import java.util.Optional;
////
////
//////
//////@Service
//////public class AiLearningService {
//////
//////    @Autowired
//////    private LearningPathRepository pathRepo;
//////
//////    @Autowired
//////    private TopicRepository topicRepo;
//////
//////    @Autowired
//////    private SubTopicRepository subTopicRepo;
//////
//////    @Autowired
//////    private GeminiService geminiService;
//////
//////    private final ObjectMapper mapper = new ObjectMapper();
//////
//////    // =====================================================
//////    // 1. GET OR GENERATE ROADMAP
//////    // =====================================================
//////    @Transactional
//////    public LearningPath getOrGenerateRoadmap(String domain) {
//////
//////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
//////        if (existing.isPresent()) return existing.get();
//////
//////        String json = geminiService.generateRoadmap(domain);
//////
//////        try {
//////            JsonNode root = mapper.readTree(json);
//////            LearningPath path = new LearningPath();
//////            path.setDomain(domain);
//////
//////            List<Module> modules = new ArrayList<>();
//////            int order = 1;
//////
//////            for (JsonNode m : root.get("modules")) {
//////                Module module = new Module();
//////                module.setTitle(m.get("title").asText());
//////                module.setSequenceOrder(order++);
//////                module.setLearningPath(path);
//////
//////                List<Topic> topics = new ArrayList<>();
//////                for (JsonNode t : m.get("topics")) {
//////                    Topic topic = new Topic();
//////                    topic.setTitle(t.asText());
//////                    topic.setModule(module);
//////                    topics.add(topic);
//////                }
//////
//////                module.setTopics(topics);
//////                modules.add(module);
//////            }
//////
//////            path.setModules(modules);
//////            return pathRepo.save(path);
//////
//////        } catch (Exception e) {
//////            throw new RuntimeException("Failed to parse roadmap", e);
//////        }
//////    }
//////
//////    // =====================================================
//////    // 2. GET SUBTOPICS (TEXT ONLY)
//////    // =====================================================
//////    @Transactional
//////    public List<SubTopic> getSubTopics(Long topicId) {
//////
//////        Topic topic = topicRepo.findById(topicId)
//////                .orElseThrow(() -> new RuntimeException("Topic not found"));
//////
//////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
//////            return topic.getSubTopics();
//////        }
//////
//////        String json = geminiService.generateSubTopics(topic.getTitle());
//////
//////        try {
//////            JsonNode arr = mapper.readTree(json);
//////            List<SubTopic> list = new ArrayList<>();
//////
//////            for (JsonNode n : arr) {
//////                SubTopic s = new SubTopic();
//////                s.setTitle(n.asText());
//////                s.setTopic(topic);
//////                list.add(s);
//////            }
//////
//////            topic.setSubTopics(list);
//////            topicRepo.save(topic);
//////            return list;
//////
//////        } catch (Exception e) {
//////            throw new RuntimeException("Failed to parse subtopics", e);
//////        }
//////    }
//////
//////    // =====================================================
//////    // 3. SUBTOPIC CONTENT (TEXT NOTES)
//////    // =====================================================
//////    @Transactional
//////    public SubTopic getContent(Long subTopicId) {
//////
//////        SubTopic sub = subTopicRepo.findById(subTopicId)
//////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//////
//////        if (sub.getContentJson() != null && !sub.getContentJson().isEmpty()) {
//////            return sub;
//////        }
//////
//////        String content = geminiService.generateTopicContent(sub.getTitle());
//////        sub.setContentJson(content);
//////        return subTopicRepo.save(sub);
//////    }
//////
//////    // =====================================================
//////    // 4. CLEAR SUBTOPIC CONTENT
//////    // =====================================================
//////    @Transactional
//////    public void clearSubTopicContent(Long subTopicId) {
//////        SubTopic sub = subTopicRepo.findById(subTopicId)
//////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//////        sub.setContentJson(null);
//////        subTopicRepo.save(sub);
//////    }
//////
//////    // =====================================================
//////    // 5. GET ALL SAVED PATHS
//////    // =====================================================
//////    public List<LearningPath> getAllSavedPaths() {
//////        return pathRepo.findAll();
//////    }
//////
//////    // =====================================================
//////    // 6. 🎥 MODULE – TEACHER STYLE EXPLANATION
//////    // =====================================================
//////    public String explainModule(String moduleName, List<String> topics) {
//////
//////        String prompt =
//////                "You are a real Indian teacher teaching in an online live class.\n\n" +
//////                "Teach slowly, step by step, like tuition class.\n" +
//////                "Use words like 'dekho', 'samjho', 'maan lo'.\n\n" +
//////                "Module: " + moduleName + "\n" +
//////                "Topics: " + topics + "\n\n" +
//////                "Rules:\n" +
//////                "1. Hinglish language\n" +
//////                "2. Explain in small parts\n" +
//////                "3. Give real-life examples\n" +
//////                "4. Give simple programming examples (spoken)\n" +
//////                "5. Separate each teaching step using '---'\n" +
//////                "6. Plain text only";
//////
//////        return geminiService.generateContent(prompt);
//////    }
//////
//////    // =====================================================
//////    // 7. 🎧 TOPIC – TEACHER STYLE EXPLANATION
//////    // =====================================================
//////    public String explainTopic(String moduleName, String topicName) {
//////
//////        String prompt =
//////                "You are teaching topic '" + topicName +
//////                "' from module '" + moduleName + "' in a live class.\n\n" +
//////                "Explain step by step like a teacher.\n" +
//////                "Use Hinglish.\n" +
//////                "Give:\n" +
//////                "- What it is\n" +
//////                "- Why it is needed\n" +
//////                "- One real-life example\n" +
//////                "- One programming example (spoken)\n\n" +
//////                "Separate each step using '---'.\n" +
//////                "Plain text only.";
//////
//////        return geminiService.generateContent(prompt);
//////    }
//////}
////
////
////package com.conceptcraft.service;
////
////import com.conceptcraft.entity.*;
////import com.conceptcraft.entity.Module;
////import com.conceptcraft.repository.*;
////import com.fasterxml.jackson.databind.JsonNode;
////import com.fasterxml.jackson.databind.ObjectMapper;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.stereotype.Service;
////import org.springframework.transaction.annotation.Transactional;
////
////import java.util.ArrayList;
////import java.util.List;
////import java.util.Optional;
////
////@Service
////public class AiLearningService {
////
////    @Autowired
////    private LearningPathRepository pathRepo;
////
////    @Autowired
////    private TopicRepository topicRepo;
////
////    @Autowired
////    private SubTopicRepository subTopicRepo;
////
////    @Autowired
////    private GeminiService geminiService;
////
////    private final ObjectMapper mapper = new ObjectMapper();
////
////    // =====================================================
////    // 1. GET OR GENERATE ROADMAP
////    // =====================================================
////    @Transactional
////    public LearningPath getOrGenerateRoadmap(String domain) {
////
////        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
////        if (existing.isPresent()) {
////            return existing.get();
////        }
////
////        String json = geminiService.generateRoadmap(domain);
////
////        try {
////            JsonNode root = mapper.readTree(json);
////
////            LearningPath path = new LearningPath();
////            path.setDomain(domain);
////
////            List<Module> modules = new ArrayList<>();
////            int order = 1;
////
////            for (JsonNode mNode : root.get("modules")) {
////                Module module = new Module();
////                module.setTitle(mNode.get("title").asText());
////                module.setSequenceOrder(order++);
////                module.setLearningPath(path);
////
////                List<Topic> topics = new ArrayList<>();
////                for (JsonNode tNode : mNode.get("topics")) {
////                    Topic topic = new Topic();
////                    topic.setTitle(tNode.asText());
////                    topic.setModule(module);
////                    topics.add(topic);
////                }
////
////                module.setTopics(topics);
////                modules.add(module);
////            }
////
////            path.setModules(modules);
////            return pathRepo.save(path);
////
////        } catch (Exception e) {
////            throw new RuntimeException("Failed to parse roadmap JSON", e);
////        }
////    }
////
////    // =====================================================
////    // 2. GET SUBTOPICS
////    // =====================================================
////    @Transactional
////    public List<SubTopic> getSubTopics(Long topicId) {
////
////        Topic topic = topicRepo.findById(topicId)
////                .orElseThrow(() -> new RuntimeException("Topic not found"));
////
////        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty()) {
////            return topic.getSubTopics();
////        }
////
////        String json = geminiService.generateSubTopics(topic.getTitle());
////
////        try {
////            JsonNode array = mapper.readTree(json);
////            List<SubTopic> list = new ArrayList<>();
////
////            for (JsonNode node : array) {
////                SubTopic sub = new SubTopic();
////                sub.setTitle(node.asText());
////                sub.setTopic(topic);
////                list.add(sub);
////            }
////
////            topic.setSubTopics(list);
////            topicRepo.save(topic);
////            return list;
////
////        } catch (Exception e) {
////            throw new RuntimeException("Failed to parse subtopics", e);
////        }
////    }
////
////    // =====================================================
////    // 3. SUBTOPIC CONTENT (TEXT NOTES)
////    // =====================================================
////    @Transactional
////    public SubTopic getContent(Long subTopicId) {
////
////        SubTopic sub = subTopicRepo.findById(subTopicId)
////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////
////        if (sub.getContentJson() != null && !sub.getContentJson().isEmpty()) {
////            return sub;
////        }
////
////        String content = geminiService.generateTopicContent(sub.getTitle());
////        sub.setContentJson(content);
////        return subTopicRepo.save(sub);
////    }
////
////    // =====================================================
////    // 4. CLEAR SUBTOPIC CONTENT
////    // =====================================================
////    @Transactional
////    public void clearSubTopicContent(Long subTopicId) {
////
////        SubTopic sub = subTopicRepo.findById(subTopicId)
////                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
////
////        sub.setContentJson(null);
////        subTopicRepo.save(sub);
////    }
////
////    // =====================================================
////    // 5. GET ALL SAVED PATHS
////    // =====================================================
////    public List<LearningPath> getAllSavedPaths() {
////        return pathRepo.findAll();
////    }
////
////    // =====================================================
////    // 6. 🎥 MODULE – TEACHER STYLE EXPLANATION
////    // =====================================================
////    public String explainModule(String moduleName, List<String> topics) {
////
////        String prompt =
////            "You are an Indian teacher teaching an online class.\n" +
////
////            "Teach module: " + moduleName + "\n" +
////            "Topics: " + topics + "\n\n" +
////
////            "Rules:\n" +
////            "- Hinglish\n" +
////            "- Step by step\n" +
////            "- Small paragraphs\n" +
////            "- Use words: dekho, samjho, maan lo\n\n" +
////
////            "Example rules (VERY IMPORTANT):\n" +
////            "- Write examples in numbered steps\n" +
////            "- Each step on NEW LINE\n" +
////            "- Never combine example steps\n\n" +
////
////            "Separate sections using '---'.\n" +
////            "Plain text only.\n" +
////
////            "Start teaching.";
////
////        return geminiService.generateContent(prompt);
////    }
////
////
////    // =====================================================
////    // 7. 🎧 TOPIC – TEACHER STYLE EXPLANATION
////    // =====================================================
////    public String explainTopic(String moduleName, String topicName) {
////
////        String prompt =
////            "You are teaching topic: " + topicName +
////            " (Module: " + moduleName + ").\n\n" +
////
////            "Rules:\n" +
////            "- Hinglish\n" +
////            "- Step by step\n" +
////            "- Small paragraphs\n\n" +
////
////            "Explain in order:\n" +
////            "1) What it is\n" +
////            "2) Why needed\n" +
////            "3) Real-life example (numbered steps)\n" +
////            "4) Programming example (numbered steps)\n\n" +
////
////            "Each example step on NEW LINE.\n" +
////            "Separate sections using '---'.\n" +
////            "Plain text only.\n" +
////
////            "Start teaching.";
////
////        return geminiService.generateContent(prompt);
////    }
////
////}
//
//package com.conceptcraft.service;
//
//import com.conceptcraft.entity.*;
//import com.conceptcraft.entity.Module;
//import com.conceptcraft.repository.*;
//import com.fasterxml.jackson.databind.JsonNode;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.*;
//
//@Service
//public class AiLearningService {
//
//    @Autowired
//    private LearningPathRepository pathRepo;
//    @Autowired
//    private TopicRepository topicRepo;
//    @Autowired
//    private SubTopicRepository subTopicRepo;
//    @Autowired
//    private GeminiService geminiService;
//
//    private final ObjectMapper mapper = new ObjectMapper();
//
//    // ================= ROADMAP =================
//    @Transactional
//    public LearningPath getOrGenerateRoadmap(String domain) {
//        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
//        if (existing.isPresent()) return existing.get();
//
//        String json = geminiService.generateRoadmap(domain);
//
//        try {
//            JsonNode root = mapper.readTree(json);
//            LearningPath path = new LearningPath();
//            path.setDomain(domain);
//
//            List<Module> modules = new ArrayList<>();
//            int order = 1;
//
//            for (JsonNode m : root.get("modules")) {
//                Module module = new Module();
//                module.setTitle(m.get("title").asText());
//                module.setSequenceOrder(order++);
//                module.setLearningPath(path);
//
//                List<Topic> topics = new ArrayList<>();
//                for (JsonNode t : m.get("topics")) {
//                    Topic topic = new Topic();
//                    topic.setTitle(t.asText());
//                    topic.setModule(module);
//                    topics.add(topic);
//                }
//
//                module.setTopics(topics);
//                modules.add(module);
//            }
//
//            path.setModules(modules);
//            return pathRepo.save(path);
//
//        } catch (Exception e) {
//            throw new RuntimeException("Failed to parse roadmap", e);
//        }
//    }
//
//    // ================= SUBTOPICS =================
//    @Transactional
//    public List<SubTopic> getSubTopics(Long topicId) {
//        Topic topic = topicRepo.findById(topicId)
//                .orElseThrow(() -> new RuntimeException("Topic not found"));
//
//        if (topic.getSubTopics() != null && !topic.getSubTopics().isEmpty())
//            return topic.getSubTopics();
//
//        String json = geminiService.generateSubTopics(topic.getTitle());
//
//        try {
//            JsonNode arr = mapper.readTree(json);
//            List<SubTopic> list = new ArrayList<>();
//
//            for (JsonNode n : arr) {
//                SubTopic s = new SubTopic();
//                s.setTitle(n.asText());
//                s.setTopic(topic);
//                list.add(s);
//            }
//
//            topic.setSubTopics(list);
//            topicRepo.save(topic);
//            return list;
//
//        } catch (Exception e) {
//            throw new RuntimeException("Failed to parse subtopics", e);
//        }
//    }
//
//    // ================= NOTES =================
//    @Transactional
//    public SubTopic getContent(Long subTopicId) {
//        SubTopic sub = subTopicRepo.findById(subTopicId)
//                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//
//        if (sub.getContentJson() != null && !sub.getContentJson().isEmpty())
//            return sub;
//
//        String content = geminiService.generateTopicContent(sub.getTitle());
//        sub.setContentJson(content);
//        return subTopicRepo.save(sub);
//    }
//
//    @Transactional
//    public void clearSubTopicContent(Long id) {
//        SubTopic sub = subTopicRepo.findById(id)
//                .orElseThrow(() -> new RuntimeException("SubTopic not found"));
//        sub.setContentJson(null);
//        subTopicRepo.save(sub);
//    }
//
//    public List<LearningPath> getAllSavedPaths() {
//        return pathRepo.findAll();
//    }
//
//    // ================= 🎥 HUMAN TUTOR PROMPT =================
//    private String tutorPromptBase() {
//        return """
//You are a REAL INDIAN TEACHER teaching students in a LIVE online class.
//
//You are NOT writing an article.
//You are SPEAKING to a student sitting in front of you.
//
//Rules:
//- Hinglish language
//- Short spoken sentences
//- Natural pauses
//- Repeat important points
//- Use words like: dekho, samjho, maan lo, dhyaan se suno
//
//Structure your lecture exactly like a real class.
//Separate each speaking section using:
//
//---
//
//Do NOT use markdown.
//Plain spoken text only.
//""";
//    }
//
//    // ================= MODULE LECTURE =================
////    public String explainModule(String moduleName, List<String> topics) {
////
////        String prompt = tutorPromptBase() + """
////Start the class.
////
////Teach this module step by step.
////
////Module:
////""" + moduleName + """
////
////Topics:
////""" + topics + """
////
////Explain:
////- What this module is
////- Why it is important
////- Explain each topic briefly
////- Give simple real-life examples
////- Give spoken programming examples
////- End like a real teacher
////""";
////
////        return geminiService.generateContent(prompt);
////    }
//    
//    
// // =====================================================
// // 🎥 MODULE – COMPLETE W3SCHOOLS STYLE LECTURE
// // =====================================================
// public String explainModule(String moduleName, List<String> topics) {
//
//     String prompt =
//         "You are teaching a FULL MODULE like W3Schools course.\n\n" +
//
//         "Module Name: " + moduleName + "\n\n" +
//
//         "CRITICAL RULES:\n" +
//         "1. You MUST explain ALL topics in this module\n" +
//         "2. For EACH topic, explain ALL its subtopics\n" +
//         "3. Do NOT skip anything\n" +
//         "4. No early summary or ending\n\n" +
//
//         "Topics List:\n" + topics + "\n\n" +
//
//         "FORMAT (VERY IMPORTANT):\n" +
//         "- Start with Topic 1\n" +
//         "- Explain ALL its subtopics\n" +
//         "- After EACH subtopic use:\n" +
//         "  ---\n" +
//         "- Then move to next topic\n\n" +
//
//         "Language: Hinglish\n" +
//         "Style: Real teacher explaining step by step\n" +
//         "Plain text only.";
//
//     return geminiService.generateContent(prompt);
// }
//
//
//    // ================= TOPIC LECTURE =================
//// // =====================================================
//// // 7. 🎧 TOPIC – FULL SUBTOPIC COVERAGE (FIXED)
//// // =====================================================
//// public String explainTopic(String moduleName, String topicName) {
////
////     String prompt =
////         "You are a professional Java trainer teaching in an online live class.\n\n" +
////
////         "Topic: '" + topicName + "' (from module: " + moduleName + ")\n\n" +
////
////         "VERY IMPORTANT INSTRUCTIONS:\n" +
////         "1. You MUST explain ALL IMPORTANT subtopics of '" + topicName + "' in ONE continuous lecture\n" +
////         "2. Do NOT stop after first concept\n" +
////         "3. Do NOT conclude early\n" +
////         "4. Do NOT say 'next class' or 'today we learned only this'\n" +
////         "5. Assume this is a COMPLETE topic session\n\n" +
////
////         "Teaching style:\n" +
////         "- Explain like a real teacher sitting in front of the student\n" +
////         "- Use Hinglish (Hindi + English mix)\n" +
////         "- Speak naturally (dekho, samjho, maan lo)\n" +
////         "- Give short examples while explaining\n\n" +
////
////         "MANDATORY subtopics to cover for '" + topicName + "':\n" +
////         "- Classes and Objects\n" +
////         "- Encapsulation\n" +
////         "- Inheritance\n" +
////         "- Polymorphism\n" +
////         "- Abstraction\n" +
////         "- Access Modifiers\n\n" +
////
////         "Rules:\n" +
////         "1. Explain each subtopic clearly\n" +
////         "2. After each subtopic, use separator '---'\n" +
////         "3. NO early summary\n" +
////         "4. NO conclusion until ALL subtopics are explained\n" +
////         "5. Plain text only (no markdown)\n\n" +
////
////         "Start directly with explanation. Do not add introduction or ending.";
////
////     return geminiService.generateContent(prompt);
//// }
//
//    
// // =====================================================
// // 🎧 TOPIC – FULL W3SCHOOLS LECTURE (NO SKIPPING)
// // =====================================================
// public String explainTopic(String moduleName, String topicName) {
//
//     String prompt =
//         "You are a professional Java instructor teaching like W3Schools tutorial + live class.\n\n" +
//
//         "Module: " + moduleName + "\n" +
//         "Topic: " + topicName + "\n\n" +
//
//         "CRITICAL INSTRUCTIONS:\n" +
//         "1. Explain the ENTIRE topic like W3Schools documentation\n" +
//         "2. You MUST cover ALL subtopics that belong to this topic\n" +
//         "3. Do NOT skip any concept\n" +
//         "4. Do NOT conclude early\n" +
//         "5. Do NOT summarize before finishing all concepts\n\n" +
//
//         "Teaching Style:\n" +
//         "- Explain one subtopic at a time\n" +
//         "- Use Hinglish\n" +
//         "- Beginner-friendly tone\n" +
//         "- Small examples\n\n" +
//
//         "VERY IMPORTANT FORMAT:\n" +
//         "- Start explaining subtopics directly\n" +
//         "- After finishing ONE subtopic, write:\n" +
//         "  ---\n" +
//         "- Continue until ALL subtopics are covered\n\n" +
//
//         "NO introduction.\n" +
//         "NO ending statement.\n" +
//         "Plain text only.";
//
//     return geminiService.generateContent(prompt);
// }
//
//    
//}
//


package com.conceptcraft.service;

import com.conceptcraft.entity.*;
import com.conceptcraft.entity.Module;
import com.conceptcraft.repository.*;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AiLearningService {

    @Autowired
    private LearningPathRepository pathRepo;

    @Autowired
    private TopicRepository topicRepo;

    // ❌ SubTopicRepo injected but NOT used anymore
    @Autowired
    private SubTopicRepository subTopicRepo;

    @Autowired
    private GeminiService geminiService;

    private final ObjectMapper mapper = new ObjectMapper();

    // =====================================================
    // 1. GET OR GENERATE ROADMAP (MODULE → TOPICS)
    // =====================================================
    @Transactional
    public LearningPath getOrGenerateRoadmap(String domain) {

        Optional<LearningPath> existing = pathRepo.findByDomain(domain);
        if (existing.isPresent()) return existing.get();

        String json = geminiService.generateRoadmap(domain);

        try {
            JsonNode root = mapper.readTree(json);
            LearningPath path = new LearningPath();
            path.setDomain(domain);

            List<Module> modules = new ArrayList<>();
            int order = 1;

            for (JsonNode m : root.get("modules")) {
                Module module = new Module();
                module.setTitle(m.get("title").asText());
                module.setSequenceOrder(order++);
                module.setLearningPath(path);

                List<Topic> topics = new ArrayList<>();
                for (JsonNode t : m.get("topics")) {
                    Topic topic = new Topic();
                    topic.setTitle(t.asText());
                    topic.setModule(module);
                    topics.add(topic);
                }

                module.setTopics(topics);
                modules.add(module);
            }

            path.setModules(modules);
            return pathRepo.save(path);

        } catch (Exception e) {
            throw new RuntimeException("Failed to parse roadmap", e);
        }
    }

    // =====================================================
    // 2. TOPIC CONTENT (DIRECT NOTES – NO SUBTOPICS)
    // =====================================================
 // =====================================================
 // TOPIC NOTES (DIRECT – NO SUBTOPICS)
 // =====================================================
 @Transactional
 public Topic getTopicContent(Long topicId) {

     Topic topic = topicRepo.findById(topicId)
             .orElseThrow(() -> new RuntimeException("Topic not found"));

     // Agar already generated hai
     if (topic.getContentJson() != null && !topic.getContentJson().isEmpty()) {
         return topic;
     }

     // AI se full detailed notes generate
     String content = geminiService.generateTopicContent(topic.getTitle());
     topic.setContentJson(content);

     return topicRepo.save(topic);
 }


    // =====================================================
    // 3. CLEAR TOPIC CONTENT (RETRY SUPPORT)
    // =====================================================
//=====================================================
//CLEAR TOPIC CONTENT (RETRY)
//=====================================================
@Transactional
public void clearTopicContent(Long topicId) {

  Topic topic = topicRepo.findById(topicId)
          .orElseThrow(() -> new RuntimeException("Topic not found"));

  topic.setContentJson(null);
  topicRepo.save(topic);
}


    // =====================================================
    // 4. GET ALL SAVED PATHS (DASHBOARD)
    // =====================================================
    public List<LearningPath> getAllSavedPaths() {
        return pathRepo.findAll();
    }

    // =====================================================
    // 5. 🎥 MODULE – TEACHER STYLE EXPLANATION
    // (PROMPT UNCHANGED)
    // =====================================================
    public String explainModule(String moduleName, List<String> topics) {

        String prompt =
                "You are a real Indian teacher teaching in an online live class.\n\n" +
                "Teach slowly, step by step, like tuition class.\n" +
                "Use words like 'dekho', 'samjho', 'maan lo'.\n\n" +
                "Module: " + moduleName + "\n" +
                "Topics: " + topics + "\n\n" +
                "Rules:\n" +
                "1. Hinglish language\n" +
                "2. Explain in small parts\n" +
                "3. Give real-life examples\n" +
                "4. Give simple programming examples (spoken)\n" +
                "5. Separate each teaching step using '---'\n" +
                "6. Plain text only";

        return geminiService.generateContent(prompt);
    }

    // =====================================================
    // 6. 🎧 TOPIC – TEACHER STYLE EXPLANATION
    // (PROMPT UNCHANGED)
    // =====================================================
    public String explainTopic(String moduleName, String topicName) {

        String prompt =
                "You are teaching topic '" + topicName +
                "' from module '" + moduleName + "' in a live class.\n\n" +
                "Explain step by step like a teacher.\n" +
                "Use Hinglish.\n" +
                "Give:\n" +
                "- What it is\n" +
                "- Why it is needed\n" +
                "- One real-life example\n" +
                "- One programming example (spoken)\n\n" +
                "Separate each step using '---'.\n" +
                "Plain text only.";

        return geminiService.generateContent(prompt);
    }
}
