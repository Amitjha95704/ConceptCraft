package com.conceptcraft.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class QuizService {

    @Autowired
    private GeminiService geminiService;

    /**
     * Generates interview questions for a specific topic using Google Gemini.
     * * @param topicName The technical topic (e.g., "Java HashMaps")
     * @return The text response from the AI containing the questions.
     */
    public String generateQuizForTopic(String topicName) {
        // 1. Construct a clear, strict prompt for the AI
        // We ask for "Medium to Hard" difficulty to make it useful for interviews.
        String prompt = String.format(
            "Create 5 multiple-choice interview questions for the topic '%s'. " +
            "For each question, provide 4 options and clearly indicate the correct answer. " +
            "Format the output clearly so it can be easily read.", 
            topicName
        );

        // 2. Call the GeminiService to send the request
        return geminiService.generateTopicContent(prompt);
    }
}