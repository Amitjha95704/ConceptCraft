//package com.conceptcraft.repository;
//
//import com.conceptcraft.entity.InterviewQuestion;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.data.jpa.repository.Query;
//import org.springframework.data.repository.query.Param;
//import org.springframework.stereotype.Repository;
//
//import java.util.List;
//
//@Repository
//public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
//
////    // ✅ FIX: Use 'MEMBER OF' instead of JOIN for List<String>
////    @Query("SELECT q FROM InterviewQuestion q WHERE :topic MEMBER OF q.relatedTopics")
////    List<InterviewQuestion> findByTopic(@Param("topic") String topic);
//	
//	// Change 'q.relatedTopics' to 'q.aiTags'
//	@Query("SELECT q FROM InterviewQuestion q WHERE :topic MEMBER OF q.aiTags")
//	List<InterviewQuestion> findByTopic(@Param("topic") String topic);
//
//    // ✅ FIX: Use 'MEMBER OF' here too
//    @Query("SELECT q FROM InterviewQuestion q WHERE :company MEMBER OF q.askedByCompanies")
//    List<InterviewQuestion> findByCompany(@Param("company") String company);
//
//    // Mixed questions (MySQL specific random order)
//    @Query(value = "SELECT * FROM interview_questions ORDER BY RAND() LIMIT 10", nativeQuery = true)
//    List<InterviewQuestion> findMixedQuestions();
//}
package com.conceptcraft.repository;

import com.conceptcraft.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {

    // ✅ FIXED: Changed 'q.topic.name' to 'q.topic.title'
    @Query("SELECT q FROM InterviewQuestion q WHERE :keyword MEMBER OF q.aiTags OR q.topic.title = :keyword")
    List<InterviewQuestion> findByTopic(@Param("keyword") String keyword);

}