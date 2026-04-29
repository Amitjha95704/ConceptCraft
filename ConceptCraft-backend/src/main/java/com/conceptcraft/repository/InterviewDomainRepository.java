package com.conceptcraft.repository;

import com.conceptcraft.entity.InterviewDomain;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InterviewDomainRepository extends JpaRepository<InterviewDomain, Long> {

    // Yeh method bohot zaroori hai.
    // Service layer mein hum iska use kar rahe hain domain ko naam se search karne ke liye.
    // Spring Boot automatically iska query bana dega: 
    // SELECT * FROM interview_domain WHERE domain_name = 'xyz';
    InterviewDomain findByDomainName(String domainName);
    List<InterviewDomain> findByUserId(Long userId);

}