// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate, Link } from 'react-router-dom';

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:8080/api/auth/login", { email, password });
      
//       // Save User Data to LocalStorage
//       localStorage.setItem("user", JSON.stringify(res.data));
//       alert("Login Successful!");
//       navigate('/dashboard'); // Dashboard par bhejo
//     } catch (err) {
//       alert("Invalid Email or Password");
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">
//         <h2 className="text-2xl font-bold mb-6 text-center text-purple-600">Login to ConceptCraft</h2>
//         <form onSubmit={handleLogin} className="space-y-4">
//           <input type="email" placeholder="Email" className="w-full p-3 border rounded" 
//             onChange={(e) => setEmail(e.target.value)} required />
//           <input type="password" placeholder="Password" className="w-full p-3 border rounded" 
//             onChange={(e) => setPassword(e.target.value)} required />
//           <button className="w-full bg-purple-600 text-white py-3 rounded font-bold hover:bg-purple-700">Login</button>
//         </form>
//         <p className="mt-4 text-center text-sm">
//           New here? <Link to="/signup" className="text-blue-600 font-bold">Signup</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Lock, Mail } from 'lucide-react'; // Icons for better UI

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Loading start

    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", { 
        email, 
        password 
      });

      // 🟢 STEP 1: Backend se User Data mila?
      if (response.data) {
        
        // 🟢 STEP 2: Browser me 'user' save karo (Yahi sabse important hai)
        // ProtectedRoute isi 'user' key ko check karta hai
        localStorage.setItem("user", JSON.stringify(response.data));
        
        // 🟢 STEP 3: Dashboard par bhejo
        alert("Login Successful!");
        navigate('/dashboard'); 
      }

    } catch (err) {
      console.error("Login Error:", err);
      alert("Invalid Email or Password! Please try again.");
    } finally {
      setLoading(false); // Loading stop
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        {/* Header */}
        <div className="text-center mb-8">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <LogIn size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-500 mt-2">Login to continue your learning journey</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="email" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" 
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="password" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
            </div>
          </div>

          {/* Login Button */}
          <button 
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-200 flex justify-center items-center gap-2 disabled:bg-gray-400"
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>

        {/* Footer Link */}
        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-600 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;