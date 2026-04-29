//package com.conceptcraft.repository;
//
//import com.conceptcraft.entity.MockInterviewResult;
//import org.springframework.data.jpa.repository.JpaRepository;
//import java.util.List;
//
//public interface MockInterviewResultRepository extends JpaRepository<MockInterviewResult, Long> {
//    // History dikhane ke liye Domain ke basis par find karein (Latest pehle)
//    List<MockInterviewResult> findByDomainNameOrderByCreatedAtDesc(String domainName);
//}

package com.conceptcraft.repository;

import com.conceptcraft.entity.MockInterviewResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MockInterviewResultRepository extends JpaRepository<MockInterviewResult, Long> {
    // 🔴 UPDATED: Find by User ID AND Domain Name
    List<MockInterviewResult> findByUserIdAndDomainNameOrderByCreatedAtDesc(Long userId, String domainName);
}

