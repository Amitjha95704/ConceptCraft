//package com.conceptcraft.controller;
//
//import com.conceptcraft.entity.User;
//import com.conceptcraft.repository.UserRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.Optional;
//
//@RestController
//@RequestMapping("/api/auth")
//@CrossOrigin(originPatterns = "*", allowCredentials = "true")
//public class AuthController {
//
//    @Autowired
//    private UserRepository userRepository;
//
//    // 1. SIGNUP
//    @PostMapping("/signup")
//    public String signup(@RequestBody User user) {
//        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
//            return "Email already exists!";
//        }
//        userRepository.save(user);
//        return "Signup Successful!";
//    }
//
//    // 2. LOGIN
//    @PostMapping("/login")
//    public User login(@RequestBody User loginData) {
//        Optional<User> user = userRepository.findByEmailAndPassword(loginData.getEmail(), loginData.getPassword());
//        if (user.isPresent()) {
//            return user.get(); // Returns User ID, Name, Email
//        } else {
//            throw new RuntimeException("Invalid Credentials");
//        }
//    }
//}
package com.conceptcraft.controller;

import com.conceptcraft.entity.User; // 👈 IMPORT CORRECT KAREIN
import com.conceptcraft.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        // Agar repo me findByEmail nahi banaya, to ye line error degi
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Email already exists!");
        }
        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        // 1. Fetch user using Repository
        User user = userRepository.findByEmail(loginRequest.getEmail());

        // 2. Validate Password
        // Agar User entity me getPassword() nahi hai, to ye line error degi
        if (user != null && user.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(user);
        }

        // 3. Return Error safely
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Email or Password");
    }
}