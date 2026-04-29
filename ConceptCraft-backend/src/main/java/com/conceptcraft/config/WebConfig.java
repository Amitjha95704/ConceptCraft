////package com.conceptcraft.config;
////
////import org.springframework.context.annotation.Configuration;
////import org.springframework.web.servlet.config.annotation.CorsRegistry;
////import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
////
////@Configuration
////public class WebConfig implements WebMvcConfigurer {
////    @Override
////    public void addCorsMappings(CorsRegistry registry) {
////        registry.addMapping("/**") // Allow all endpoints
////                .allowedOrigins("http://localhost:5173") // Allow Frontend
////                .allowedMethods("GET", "POST", "PUT", "DELETE");
////    }
////}
//
//package com.conceptcraft.config;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.web.reactive.function.client.WebClient;
//import org.springframework.web.servlet.config.annotation.CorsRegistry;
//import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
//
//@Configuration
//public class WebConfig implements WebMvcConfigurer {
//
//    // =================================================================
//    // 1. FIX FOR YOUR CURRENT ERROR (WebClient Bean)
//    // =================================================================
//    @Bean
//    public WebClient.Builder webClientBuilder() {
//        return WebClient.builder();
//    }
//
//    // =================================================================
//    // 2. GLOBAL CORS CONFIGURATION (Frontend Connection)
//    // Ye zaroori hai taaki React (5173) bina rukawat Backend se data le sake
//    // =================================================================
//    @Override
//    public void addCorsMappings(CorsRegistry registry) {
//        registry.addMapping("/**") // Saare endpoints ke liye allow karo
//                .allowedOrigins("http://localhost:5173", "http://localhost:3000") // React ke URLs
//                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Allowed Actions
//                .allowedHeaders("*")
//                .allowCredentials(true);
//    }
//}

package com.conceptcraft.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Bean
    public WebClient.Builder webClientBuilder() {
        return WebClient.builder();
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                // "allowedOrigins" ki jagah "allowedOriginPatterns" use karein
                .allowedOriginPatterns("*") 
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true); // Ab ye error nahi dega
    }
}