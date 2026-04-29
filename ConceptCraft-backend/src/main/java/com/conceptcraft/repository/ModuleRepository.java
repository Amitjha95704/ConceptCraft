package com.conceptcraft.repository;

import com.conceptcraft.entity.Module;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ModuleRepository extends JpaRepository<Module, Long> {
    
    // Find all modules belonging to a specific Learning Path
    List<Module> findByLearningPathId(Long learningPathId);
    
}