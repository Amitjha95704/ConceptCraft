//package com.conceptcraft.repository;
//
//import com.conceptcraft.entity.LearningPath;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;
//
//import java.util.Optional;
//
//@Repository
//public interface LearningPathRepository extends JpaRepository<LearningPath, Long> {
//
//    // Custom finder: Useful if you want to find a specific path by name
//    // e.g., "Java Backend Path"
//    Optional<LearningPath> findByTitle(String title);
//
//	Optional<LearningPath> findByDomain(String domain);
//    
//}

package com.conceptcraft.repository;

import com.conceptcraft.entity.LearningPath;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LearningPathRepository extends JpaRepository<LearningPath, Long> {
    
    // OLD ERROR: Optional<LearningPath> findByTitle(String title);
    
    // NEW CORRECT: Match the 'domain' field in your Entity
    Optional<LearningPath> findByDomain(String domain);
}