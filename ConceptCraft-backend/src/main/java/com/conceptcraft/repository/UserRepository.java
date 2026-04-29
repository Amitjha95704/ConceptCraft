//package com.conceptcraft.repository;
//
//import com.conceptcraft.entity.User;
//import org.springframework.data.jpa.repository.JpaRepository;
//import java.util.Optional;
//
//public interface UserRepository extends JpaRepository<User, Long> {
//    Optional<User> findByEmail(String email);
//    Optional<User> findByEmailAndPassword(String email, String password);
//}

package com.conceptcraft.repository;

import com.conceptcraft.entity.User; // 👈 IMPORT CHECK KAREIN
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // ✅ Ye method define hona zaroori hai tabhi controller me call hoga
    User findByEmail(String email);
}