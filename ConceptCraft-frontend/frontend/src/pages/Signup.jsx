import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // 1. useNavigate Import kiya

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // 2. Initialize Hook
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault(); // Page reload rokne ke liye
    
    try {
      // Backend call
      const response = await axios.post("http://localhost:8080/api/auth/signup", { 
        name, 
        email, 
        password 
      });

      // 3. CHECK RESPONSE
      // Agar backend "Email already exists" bhej raha hai, to wo success 200 OK ho sakta hai,
      // lekin humein text check karna padega.
      if (response.data === "Email already exists!") {
        alert("Email already exists! Please try Login.");
        return; // Redirect mat karo
      }

      // 4. SUCCESS REDIRECT
      alert("Signup Successful! Redirecting to Login...");
      navigate('/login'); // 👈 YEH LINE ZAROORI HAI

    } catch (err) {
      console.error(err);
      alert("Signup Failed! Please check backend connection.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 border border-gray-200">
        <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
            <p className="text-sm text-gray-500">Join ConceptCraft today</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Full Name</label>
            <input 
              type="text" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition" 
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition" 
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Password</label>
            <input 
              type="password" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg mt-2">
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-green-600 font-bold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;