//package com.conceptcraft.dto;
//
//import lombok.Data;
//import java.util.Collections;
//import java.util.List;
//
//@Data
//public class GeminiRequest {
//
//    // The top-level list required by Gemini API
//    private List<Content> contents;
//
//    // Constructor to easily create a request with a single text prompt
//    public GeminiRequest(String prompt) {
//        this.contents = Collections.singletonList(new Content(prompt));
//    }
//
//    // --- Inner Classes defining the JSON structure ---
//
//    @Data
//    public static class Content {
//        private List<Part> parts;
//
//        public Content(String text) {
//            this.parts = Collections.singletonList(new Part(text));
//        }
//    }
//
//    @Data
//    public static class Part {
//        private String text;
//
//        public Part(String text) {
//            this.text = text;
//        }
//    }
//}

package com.conceptcraft.dto;

import java.util.Collections;
import java.util.List;

public class GeminiRequest {
    private List<Content> contents;

    public GeminiRequest(String prompt) {
        this.contents = Collections.singletonList(new Content(prompt));
    }

    public List<Content> getContents() { return contents; }
    public void setContents(List<Content> contents) { this.contents = contents; }

    public static class Content {
        private List<Part> parts;
        public Content(String text) { this.parts = Collections.singletonList(new Part(text)); }
        public List<Part> getParts() { return parts; }
        public void setParts(List<Part> parts) { this.parts = parts; }
    }

    public static class Part {
        private String text;
        public Part(String text) { this.text = text; }
        public String getText() { return text; }
        public void setText(String text) { this.text = text; }
    }
}