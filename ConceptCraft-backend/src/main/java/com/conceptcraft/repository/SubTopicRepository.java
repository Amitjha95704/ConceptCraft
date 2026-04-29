package com.conceptcraft.repository;

import com.conceptcraft.entity.SubTopic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubTopicRepository extends JpaRepository<SubTopic, Long> {

    // Custom finder: Retrieves all sub-topics (content sections) 
    // associated with a specific Topic ID.
    List<SubTopic> findByTopicId(Long topicId);
    
}