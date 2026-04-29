package com.conceptcraft.repository;

import com.conceptcraft.entity.Topic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TopicRepository extends JpaRepository<Topic, Long> {
    
    // Custom method: Spring Data JPA automatically generates the SQL for this
    // based on the method name. It finds all topics where module.id matches.
    List<Topic> findByModuleId(Long moduleId);
    
 // ✅ NEW ADDITION: Finds a Topic by its Name (Title)
    // Ye zaroori hai taaki hum AI Service se aaye questions ko sahi Topic se jod sakein.
    Topic findByTitle(String title);
    
}