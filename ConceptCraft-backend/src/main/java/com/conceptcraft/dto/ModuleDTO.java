package com.conceptcraft.dto;

import lombok.Data;
import java.util.List;

@Data
public class ModuleDTO {
    
    private Long id;
    
    private String title;
    
    // Crucial for frontend to show modules in the correct order (1, 2, 3...)
    private int sequenceOrder; 
    
    // Calculated field: How many topics are in this module? (Useful for UI badges)
    private int topicCount; 
    
    // A simple list of topic names (e.g., ["Intro", "Setup", "First App"]) for preview cards
    private List<String> topicTitles; 
}