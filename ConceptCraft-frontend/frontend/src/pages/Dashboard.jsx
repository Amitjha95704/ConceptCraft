

// // // // // // // import React, { useState } from 'react';
// // // // // // // import { getAiRoadmap } from '../services/api';
// // // // // // // import { Search, BookOpen, Loader } from 'lucide-react';
// // // // // // // import { useNavigate } from 'react-router-dom';

// // // // // // // const Dashboard = () => {
// // // // // // //   const [domain, setDomain] = useState("");
// // // // // // //   const [loading, setLoading] = useState(false);
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const handleSearch = async () => {
// // // // // // //     if (!domain) return;
// // // // // // //     setLoading(true);
// // // // // // //     try {
// // // // // // //       const roadmapData = await getAiRoadmap(domain);
// // // // // // //       // Data ko state me save karke Study Page pe bhejenge
// // // // // // //       navigate('/study', { state: { roadmap: roadmapData, domain: domain } });
// // // // // // //     } catch (error) {
// // // // // // //       alert("AI Roadmap generation failed. Try again.");
// // // // // // //     }
// // // // // // //     setLoading(false);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center justify-center p-6">
// // // // // // //       <div className="text-center max-w-2xl">
// // // // // // //         <h1 className="text-5xl font-bold text-gray-900 mb-6">
// // // // // // //           What do you want to <span className="text-indigo-600">Master?</span>
// // // // // // //         </h1>
// // // // // // //         <p className="text-gray-600 text-lg mb-8">
// // // // // // //           Enter a domain (e.g., "Full Stack Java", "Data Science", "MERN Stack"). 
// // // // // // //           AI will generate a complete roadmap for you.
// // // // // // //         </p>

// // // // // // //         <div className="bg-white p-2 rounded-full shadow-xl flex items-center border border-gray-200">
// // // // // // //           <Search className="text-gray-400 ml-4" />
// // // // // // //           <input 
// // // // // // //             type="text" 
// // // // // // //             placeholder="Ex: Java Full Stack Developer..." 
// // // // // // //             className="flex-1 p-4 outline-none text-lg rounded-full"
// // // // // // //             value={domain}
// // // // // // //             onChange={(e) => setDomain(e.target.value)}
// // // // // // //             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// // // // // // //           />
// // // // // // //           <button 
// // // // // // //             onClick={handleSearch}
// // // // // // //             disabled={loading}
// // // // // // //             className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// // // // // // //           >
// // // // // // //             {loading ? <Loader className="animate-spin" /> : "Generate Path"}
// // // // // // //           </button>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Dashboard;

// // // // // import React, { useState } from 'react';
// // // // // import { getAiRoadmap } from '../services/api';
// // // // // import { Search, Loader, Bot, ArrowRight } from 'lucide-react'; // Icons import kiye
// // // // // import { useNavigate } from 'react-router-dom';

// // // // // const Dashboard = () => {
// // // // //   const [domain, setDomain] = useState("");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const navigate = useNavigate();

// // // // //   // --- 1. EXISTING: Roadmap Search Logic ---
// // // // //   const handleSearch = async () => {
// // // // //     if (!domain) return;
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const roadmapData = await getAiRoadmap(domain);
// // // // //       navigate('/study', { state: { roadmap: roadmapData, domain: domain } });
// // // // //     } catch (error) {
// // // // //       alert("AI Roadmap generation failed. Try again.");
// // // // //     }
// // // // //     setLoading(false);
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      
// // // // //       {/* --- SECTION 1: HERO & ROADMAP SEARCH (Existing Code) --- */}
// // // // //       <div className="text-center max-w-3xl mt-10">
// // // // //         <h1 className="text-5xl font-bold text-gray-900 mb-6">
// // // // //           What do you want to <span className="text-indigo-600">Master?</span>
// // // // //         </h1>
// // // // //         <p className="text-gray-600 text-lg mb-8">
// // // // //           Enter a domain (e.g., "Full Stack Java", "Data Science"). 
// // // // //           AI will generate a complete roadmap for you.
// // // // //         </p>

// // // // //         <div className="bg-white p-2 rounded-full shadow-xl flex items-center border border-gray-200 transition-shadow hover:shadow-2xl">
// // // // //           <Search className="text-gray-400 ml-4" />
// // // // //           <input 
// // // // //             type="text" 
// // // // //             placeholder="Ex: Java Full Stack Developer..." 
// // // // //             className="flex-1 p-4 outline-none text-lg rounded-full"
// // // // //             value={domain}
// // // // //             onChange={(e) => setDomain(e.target.value)}
// // // // //             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// // // // //           />
// // // // //           <button 
// // // // //             onClick={handleSearch}
// // // // //             disabled={loading}
// // // // //             className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// // // // //           >
// // // // //             {loading ? <Loader className="animate-spin" /> : "Generate Path"}
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* --- DIVIDER --- */}
// // // // //       <div className="w-full max-w-4xl border-b border-gray-200 my-16 relative">
// // // // //         <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium">
// // // // //           OR EXPLORE
// // // // //         </span>
// // // // //       </div>

// // // // //       {/* --- SECTION 2: NEW FEATURE CARDS (Interview Prep) --- */}
// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        
// // // // //         {/* Card 1: AI Interview Prep (NEW) */}
// // // // //         <div 
// // // // //           onClick={() => navigate('/ai-dashboard')} 
// // // // //           className="group cursor-pointer bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-purple-200 transition-all duration-300 relative overflow-hidden"
// // // // //         >
// // // // //           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
// // // // //             <Bot size={100} className="text-purple-600" />
// // // // //           </div>
          
// // // // //           <div className="h-14 w-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
// // // // //             <Bot size={32} />
// // // // //           </div>
          
// // // // //           <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Interview Prep</h3>
// // // // //           <p className="text-gray-500 mb-6">
// // // // //             Practice real interview questions for companies like Google, Amazon, & TCS. Generated by AI based on your topic.
// // // // //           </p>
          
// // // // //           <span className="text-purple-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
// // // // //             Start Practicing <ArrowRight size={20} />
// // // // //           </span>
// // // // //         </div>

// // // // //         {/* Card 2: My Saved Roadmaps (Example placeholder) */}
// // // // //         <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 opacity-70 hover:opacity-100 transition cursor-pointer">
// // // // //            <div className="h-14 w-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
// // // // //             <Search size={32} />
// // // // //           </div>
// // // // //           <h3 className="text-2xl font-bold text-gray-900 mb-2">Saved Roadmaps</h3>
// // // // //           <p className="text-gray-500 mb-6">
// // // // //             View your previously generated learning paths and track your progress.
// // // // //           </p>
// // // // //           <span className="text-blue-600 font-bold flex items-center gap-2">
// // // // //             View Library <ArrowRight size={20} />
// // // // //           </span>
// // // // //         </div>

// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Dashboard;

// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { getAiRoadmap } from '../services/api';
// // // // // // import { Search, Loader, Bot, ArrowRight, BookOpen, Briefcase } from 'lucide-react';
// // // // // // import { useNavigate } from 'react-router-dom';
// // // // // // import axios from 'axios'; // Axios import zaroori hai

// // // // // // const Dashboard = () => {
// // // // // //   const [domain, setDomain] = useState("");
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [savedDomains, setSavedDomains] = useState([]); // Purane domains store karne ke liye
// // // // // //   const navigate = useNavigate();

// // // // // //   // --- 1. FETCH SAVED DOMAINS ON LOAD ---
// // // // // //   useEffect(() => {
// // // // // //     // Ye API call aapke purane domains (Java Full Stack, etc.) layegi
// // // // // //     axios.get("http://localhost:8080/api/domain-interview/all")
// // // // // //       .then(response => {
// // // // // //         setSavedDomains(response.data);
// // // // // //       })
// // // // // //       .catch(error => console.error("Error loading saved domains:", error));
// // // // // //   }, []);

// // // // // //   // --- 2. HANDLE NEW SEARCH ---
// // // // // //   const handleSearch = async () => {
// // // // // //     if (!domain) return;
// // // // // //     setLoading(true);
// // // // // //     try {
// // // // // //       const roadmapData = await getAiRoadmap(domain);
// // // // // //       navigate('/study', { state: { roadmap: roadmapData, domain: domain } });
// // // // // //     } catch (error) {
// // // // // //       alert("AI Roadmap generation failed. Try again.");
// // // // // //     }
// // // // // //     setLoading(false);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      
// // // // // //       {/* HEADER SECTION */}
// // // // // //       <div className="text-center max-w-3xl mt-6">
// // // // // //         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
// // // // // //           What do you want to <span className="text-indigo-600">Master?</span>
// // // // // //         </h1>
        
// // // // // //         {/* Search Bar */}
// // // // // //         <div className="bg-white p-2 rounded-full shadow-lg flex items-center border border-gray-200 transition-shadow hover:shadow-xl">
// // // // // //           <Search className="text-gray-400 ml-4" />
// // // // // //           <input 
// // // // // //             type="text" 
// // // // // //             placeholder="Ex: Java Full Stack Developer..." 
// // // // // //             className="flex-1 p-3 outline-none text-lg rounded-full"
// // // // // //             value={domain}
// // // // // //             onChange={(e) => setDomain(e.target.value)}
// // // // // //             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// // // // // //           />
// // // // // //           <button 
// // // // // //             onClick={handleSearch}
// // // // // //             disabled={loading}
// // // // // //             className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// // // // // //           >
// // // // // //             {loading ? <Loader className="animate-spin size-5" /> : "Generate Path"}
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* DIVIDER */}
// // // // // //       <div className="w-full max-w-5xl border-b border-gray-200 my-12 relative">
// // // // // //         <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
// // // // // //           YOUR LEARNING DASHBOARD
// // // // // //         </span>
// // // // // //       </div>

// // // // // //       {/* ======================================================= */}
// // // // // //       {/* 🚀 REAL DATA SECTION: SAVED DOMAINS & INTERVIEW PREP    */}
// // // // // //       {/* ======================================================= */}
// // // // // //       <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
// // // // // //         {/* 1. GENERAL INTERVIEW CARD (Generic) */}
// // // // // //         <div 
// // // // // //           onClick={() => navigate('/ai-dashboard')} 
// // // // // //           className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg cursor-pointer transform hover:-translate-y-1 transition duration-300 relative overflow-hidden"
// // // // // //         >
// // // // // //           <Bot size={48} className="text-purple-200 mb-4" />
// // // // // //           <h3 className="text-2xl font-bold mb-2">AI Interview Hub</h3>
// // // // // //           <p className="text-purple-100 text-sm mb-6">
// // // // // //             Practice generic interview questions for any topic using AI.
// // // // // //           </p>
// // // // // //           <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-4 py-2 rounded-lg backdrop-blur-sm">
// // // // // //             Explore Hub <ArrowRight size={18} />
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {/* 2. DYNAMIC SAVED DOMAINS (LOOP) - Yahan aapka "Java Full Stack" dikhega */}
// // // // // //         {savedDomains.length > 0 ? (
// // // // // //           savedDomains.map((item, index) => (
// // // // // //             <div key={item.id || index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
              
// // // // // //               <div>
// // // // // //                 <div className="flex justify-between items-start mb-4">
// // // // // //                   <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
// // // // // //                     <BookOpen size={20} />
// // // // // //                   </div>
// // // // // //                   <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">
// // // // // //                     Active
// // // // // //                   </span>
// // // // // //                 </div>
                
// // // // // //                 <h3 className="text-xl font-bold text-gray-800 line-clamp-2">
// // // // // //                   {item.domainName || "Untitled Domain"}
// // // // // //                 </h3>
// // // // // //                 <p className="text-gray-500 text-sm mt-2 line-clamp-2">
// // // // // //                   Topics: {item.coveredTopics ? item.coveredTopics.join(", ") : "General"}
// // // // // //                 </p>
// // // // // //               </div>

// // // // // //               {/* ACTION BUTTONS */}
// // // // // //               <div className="mt-6 flex flex-col gap-3">
                
// // // // // //                 {/* Button A: Go to Study Page */}
// // // // // //                 <button 
// // // // // //                   onClick={() => navigate(`/topic/${item.id}`)} // Ya jo bhi aapka study route hai
// // // // // //                   className="w-full py-2 border border-gray-200 rounded-lg text-gray-600 font-semibold hover:bg-gray-50 transition text-sm"
// // // // // //                 >
// // // // // //                   View Roadmap
// // // // // //                 </button>

// // // // // //                 {/* Button B: 🟢 INTERVIEW PREP (DIRECT LINK) */}
// // // // // //                 <button 
// // // // // //                   onClick={() => navigate(`/domain/${item.id}/interview-prep`)}
// // // // // //                   className="w-full py-2 bg-purple-50 text-purple-700 rounded-lg font-bold hover:bg-purple-100 transition flex items-center justify-center gap-2 text-sm border border-purple-100"
// // // // // //                 >
// // // // // //                   <Briefcase size={16} />
// // // // // //                   Practice Interview
// // // // // //                 </button>

// // // // // //               </div>
// // // // // //             </div>
// // // // // //           ))
// // // // // //         ) : (
// // // // // //           // Empty State agar koi domain nahi hai
// // // // // //           <div className="bg-gray-100 rounded-2xl p-6 border border-dashed border-gray-300 flex flex-col items-center justify-center text-center text-gray-500">
// // // // // //             <p>No saved roadmaps yet.</p>
// // // // // //             <p className="text-xs mt-1">Generate one above!</p>
// // // // // //           </div>
// // // // // //         )}

// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Dashboard;

// // // // import React, { useState, useEffect } from 'react';
// // // // import { getAiRoadmap } from '../services/api';
// // // // import { Search, Loader, Bot, ArrowRight, BookOpen, Mic } from 'lucide-react'; // Mic Icon add kiya
// // // // import { useNavigate } from 'react-router-dom';
// // // // import axios from 'axios';

// // // // const Dashboard = () => {
// // // //   const [domain, setDomain] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [savedDomains, setSavedDomains] = useState([]);
// // // //   const navigate = useNavigate();

// // // //   // --- 1. FETCH SAVED DOMAINS ON LOAD ---
// // // //   useEffect(() => {
// // // //     fetchSavedDomains();
// // // //   }, []);

// // // //   const fetchSavedDomains = async () => {
// // // //     try {
// // // //       const response = await axios.get("http://localhost:8080/api/domain-interview/all");
// // // //       setSavedDomains(response.data);
// // // //     } catch (error) {
// // // //       console.error("Error loading saved domains:", error);
// // // //     }
// // // //   };

// // // //   // --- 2. HANDLE NEW SEARCH & SAVE ---
// // // //   const handleSearch = async () => {
// // // //     if (!domain) return;
// // // //     setLoading(true);

// // // //     try {
// // // //       // Step A: Roadmap Generate
// // // //       const roadmapData = await getAiRoadmap(domain);

// // // //       // Step B: Save to DB
// // // //       const savePayload = {
// // // //         domainName: domain,
// // // //         coveredTopics: roadmapData.topics ? roadmapData.topics.map(t => t.title) : [] 
// // // //       };

// // // //       await axios.post("http://localhost:8080/api/domain-interview/create", savePayload);
      
// // // //       // Step C: Refresh List & Navigate
// // // //       await fetchSavedDomains();
// // // //       navigate('/study', { state: { roadmap: roadmapData, domain: domain } });

// // // //     } catch (error) {
// // // //       console.error("Error:", error);
// // // //       // Fallback
// // // //       navigate('/study', { state: { domain: domain } });
// // // //     }
    
// // // //     setLoading(false);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      
// // // //       {/* HEADER SECTION */}
// // // //       <div className="text-center max-w-3xl mt-6">
// // // //         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
// // // //           Master Any <span className="text-indigo-600">Domain</span>
// // // //         </h1>
        
// // // //         {/* Search Bar */}
// // // //         <div className="bg-white p-2 rounded-full shadow-lg flex items-center border border-gray-200 transition-shadow hover:shadow-xl">
// // // //           <Search className="text-gray-400 ml-4" />
// // // //           <input 
// // // //             type="text" 
// // // //             placeholder="Ex: Java Full Stack, MERN Stack, Data Science..." 
// // // //             className="flex-1 p-3 outline-none text-lg rounded-full"
// // // //             value={domain}
// // // //             onChange={(e) => setDomain(e.target.value)}
// // // //             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// // // //           />
// // // //           <button 
// // // //             onClick={handleSearch}
// // // //             disabled={loading}
// // // //             className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// // // //           >
// // // //             {loading ? <Loader className="animate-spin size-5" /> : "Generate Path"}
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       <div className="w-full max-w-5xl border-b border-gray-200 my-12 relative">
// // // //         <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
// // // //           YOUR LEARNING & INTERVIEW DASHBOARD
// // // //         </span>
// // // //       </div>

// // // //       {/* ======================================================= */}
// // // //       {/* 🚀 DOMAIN CARDS SECTION                                 */}
// // // //       {/* ======================================================= */}
// // // //       <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
// // // //         {/* 1. GENERAL INTERVIEW HUB (Static Card) */}
// // // //         <div 
// // // //           onClick={() => navigate('/mock-interview', { state: { domain: "General Technical" } })} 
// // // //           className="bg-gradient-to-br from-gray-800 to-black rounded-2xl p-6 text-white shadow-lg cursor-pointer transform hover:-translate-y-1 transition duration-300 relative overflow-hidden group"
// // // //         >
// // // //           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
// // // //             <Bot size={100} />
// // // //           </div>
// // // //           <Bot size={48} className="text-purple-400 mb-4" />
// // // //           <h3 className="text-2xl font-bold mb-2">General Mock Interview</h3>
// // // //           <p className="text-gray-400 text-sm mb-6">
// // // //             Not sure which domain? Take a general technical interview round.
// // // //           </p>
// // // //           <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-4 py-2 rounded-lg backdrop-blur-sm hover:bg-white/30 transition">
// // // //             Start General <ArrowRight size={18} />
// // // //           </div>
// // // //         </div>

// // // //         {/* 2. DYNAMIC SAVED DOMAINS (From Database) */}
// // // //         {savedDomains.length > 0 ? (
// // // //           savedDomains.map((item, index) => (
// // // //             <div key={item.id || index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
              
// // // //               <div>
// // // //                 <div className="flex justify-between items-start mb-4">
// // // //                   <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
// // // //                     <BookOpen size={20} />
// // // //                   </div>
// // // //                   <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">
// // // //                     Ready
// // // //                   </span>
// // // //                 </div>
                
// // // //                 <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
// // // //                   {item.domainName || "Untitled Domain"}
// // // //                 </h3>
// // // //                 <p className="text-gray-500 text-xs mt-2 mb-4 line-clamp-2">
// // // //                   Includes: {item.coveredTopics ? item.coveredTopics.slice(0,3).join(", ") + "..." : "All Topics"}
// // // //                 </p>
// // // //               </div>

// // // //               {/* ACTION BUTTONS */}
// // // //               <div className="flex flex-col gap-3 mt-2">
                
// // // //                 {/* 🟢 NEW: START DOMAIN INTERVIEW BUTTON (High Visibility) */}
// // // //                 <button 
// // // //                   onClick={() => navigate('/mock-interview', { state: { domain: item.domainName } })}
// // // //                   className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
// // // //                 >
// // // //                   <Mic size={18} />
// // // //                   Start Mock Interview
// // // //                 </button>

// // // //                 {/* Study Button */}
// // // //                 <button 
// // // //                   onClick={() => navigate(`/topic/${item.id}`)} // Adjust ID/Route logic if needed
// // // //                   className="w-full py-2 border border-gray-200 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 transition text-sm"
// // // //                 >
// // // //                   View Roadmap
// // // //                 </button>

// // // //               </div>
// // // //             </div>
// // // //           ))
// // // //         ) : (
// // // //           <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl p-10">
// // // //             <p>No domains saved yet.</p>
// // // //             <p className="text-sm">Search above to create one!</p>
// // // //           </div>
// // // //         )}

// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Dashboard;

// // // import React, { useState, useEffect } from 'react';
// // // import { getAiRoadmap } from '../services/api';
// // // import { Search, Loader, Bot, ArrowRight, BookOpen, Mic, FileText } from 'lucide-react'; // FileText icon add kiya notes ke liye
// // // import { useNavigate } from 'react-router-dom';
// // // import axios from 'axios';

// // // const Dashboard = () => {
// // //   const [domain, setDomain] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [savedDomains, setSavedDomains] = useState([]);
// // //   const navigate = useNavigate();

// // //   // --- 1. FETCH SAVED DOMAINS ON LOAD ---
// // //   useEffect(() => {
// // //     fetchSavedDomains();
// // //   }, []);

// // //   const fetchSavedDomains = async () => {
// // //     try {
// // //       const response = await axios.get("http://localhost:8080/api/domain-interview/all");
// // //       setSavedDomains(response.data);
// // //     } catch (error) {
// // //       console.error("Error loading saved domains:", error);
// // //     }
// // //   };

// // //   // --- 2. HANDLE NEW SEARCH & SAVE ---
// // //   const handleSearch = async () => {
// // //     if (!domain) return;
// // //     setLoading(true);

// // //     try {
// // //       const roadmapData = await getAiRoadmap(domain);

// // //       const savePayload = {
// // //         domainName: domain,
// // //         coveredTopics: roadmapData.topics ? roadmapData.topics.map(t => t.title) : [] 
// // //       };

// // //       await axios.post("http://localhost:8080/api/domain-interview/create", savePayload);
// // //       await fetchSavedDomains();
// // //       navigate('/study', { state: { roadmap: roadmapData, domain: domain } });

// // //     } catch (error) {
// // //       console.error("Error:", error);
// // //       navigate('/study', { state: { domain: domain } });
// // //     }
    
// // //     setLoading(false);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      
// // //       {/* HEADER SECTION */}
// // //       <div className="text-center max-w-3xl mt-6">
// // //         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
// // //           What You Want to <span className="text-indigo-600">Master ?</span>
// // //         </h1>
        
// // //         {/* Search Bar */}
// // //         <div className="bg-white p-2 rounded-full shadow-lg flex items-center border border-gray-200 transition-shadow hover:shadow-xl">
// // //           <Search className="text-gray-400 ml-4" />
// // //           <input 
// // //             type="text" 
// // //             placeholder="Ex: Java Full Stack, MERN Stack, Data Science..." 
// // //             className="flex-1 p-3 outline-none text-lg rounded-full"
// // //             value={domain}
// // //             onChange={(e) => setDomain(e.target.value)}
// // //             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// // //           />
// // //           <button 
// // //             onClick={handleSearch}
// // //             disabled={loading}
// // //             className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// // //           >
// // //             {loading ? <Loader className="animate-spin size-5" /> : "Generate Path"}
// // //           </button>
// // //         </div>
// // //       </div>

// // //       <div className="w-full max-w-5xl border-b border-gray-200 my-12 relative">
// // //         <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
// // //           YOUR LEARNING & INTERVIEW DASHBOARD
// // //         </span>
// // //       </div>

// // //       {/* ======================================================= */}
// // //       {/* 🚀 DOMAIN CARDS SECTION                                 */}
// // //       {/* ======================================================= */}
// // //       <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
// // //         {/* 1. GENERAL INTERVIEW HUB (Static Card) */}
// // //         <div 
// // //           onClick={() => navigate('/mock-interview', { state: { domain: "General Technical" } })} 
// // //           className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 text-white shadow-lg cursor-pointer transform hover:-translate-y-1 transition duration-300 relative overflow-hidden group"
// // //         >
// // //           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
// // //             <Bot size={100} />
// // //           </div>
// // //           <Bot size={48} className="text-purple-400 mb-4" />
// // //           <h3 className="text-2xl font-bold mb-2">General Mock Interview</h3>
// // //           <p className="text-gray-400 text-sm mb-6">
// // //             Practice generic aptitude and coding questions.
// // //           </p>
// // //           <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-4 py-2 rounded-lg backdrop-blur-sm hover:bg-white/30 transition">
// // //             Start General <ArrowRight size={18} />
// // //           </div>
// // //         </div>

// // //         {/* 2. DYNAMIC SAVED DOMAINS (From Database) */}
// // //         {savedDomains.length > 0 ? (
// // //           savedDomains.map((item, index) => (
// // //             <div key={item.id || index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
              
// // //               <div>
// // //                 <div className="flex justify-between items-start mb-4">
// // //                   <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
// // //                     <BookOpen size={20} />
// // //                   </div>
// // //                   <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">
// // //                     Active
// // //                   </span>
// // //                 </div>
                
// // //                 <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
// // //                   {item.domainName || "Untitled Domain"}
// // //                 </h3>
// // //                 <p className="text-gray-500 text-xs mt-2 mb-4 line-clamp-2">
// // //                   Includes: {item.coveredTopics ? item.coveredTopics.slice(0,3).join(", ") + "..." : "All Topics"}
// // //                 </p>
// // //               </div>

// // //               {/* ACTION BUTTONS (SIDE BY SIDE 🟢🟣) */}
// // //               <div className="flex gap-3 mt-4">
                
// // //                 {/* Left Button: MOCK INTERVIEW */}
// // //                 <button 
// // //                   onClick={() => navigate('/mock-interview', { state: { domain: item.domainName } })}
// // //                   className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition flex flex-col items-center justify-center gap-1 shadow-sm text-sm"
// // //                   title="Start Interview"
// // //                 >
// // //                   <Mic size={18} />
// // //                   <span>Interview</span>
// // //                 </button>

// // //                 {/* Right Button: VIEW NOTES/ROADMAP */}
// // //                 <button 
// // //                   onClick={() => navigate(`/topic/${item.id}`)} 
// // //                   className="flex-1 py-3 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl font-bold hover:bg-indigo-100 transition flex flex-col items-center justify-center gap-1 text-sm"
// // //                   title="Read Notes"
// // //                 >
// // //                   <FileText size={18} />
// // //                   <span>View Notes</span>
// // //                 </button>

// // //               </div>
// // //             </div>
// // //           ))
// // //         ) : (
// // //           <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl p-10">
// // //             <p>No domains saved yet.</p>
// // //           </div>
// // //         )}

// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;

// // import React, { useState, useEffect } from 'react';
// // import { getAiRoadmap } from '../services/api';
// // import { Search, Loader, Bot, ArrowRight, BookOpen, Mic, FileText, LogOut, User } from 'lucide-react'; 
// // import { useNavigate } from 'react-router-dom';
// // import axios from 'axios';

// // const Dashboard = () => {
// //   const [domain, setDomain] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [savedDomains, setSavedDomains] = useState([]);
// //   const navigate = useNavigate();

// //   // 🟢 1. GET LOGGED IN USER
// //   const user = JSON.parse(localStorage.getItem("user"));

// //   // 🟢 2. SECURITY CHECK & DATA FETCH
// //   useEffect(() => {
// //     if (!user) {
// //       navigate('/'); // Login nahi hai to bhaga do
// //     } else {
// //       fetchSavedDomains();
// //     }
// //   }, []);

// //   const fetchSavedDomains = async () => {
// //     if(!user) return;
// //     try {
// //       // 🟢 API UPDATE: Sirf is user ka data laao
// //       const response = await axios.get(`http://localhost:8080/api/domain-interview/my-domains/${user.id}`);
// //       setSavedDomains(response.data);
// //     } catch (error) {
// //       console.error("Error loading saved domains:", error);
// //     }
// //   };

// //   // 🟢 3. LOGOUT FUNCTION
// //   const handleLogout = () => {
// //     localStorage.removeItem("user");
// //     navigate('/');
// //   };

// //   // 🟢 4. HANDLE NEW SEARCH & SAVE (With User ID)
// //   const handleSearch = async () => {
// //     if (!domain) return;
// //     setLoading(true);

// //     try {
// //       const roadmapData = await getAiRoadmap(domain);

// //       const savePayload = {
// //         domainName: domain,
// //         coveredTopics: roadmapData.topics ? roadmapData.topics.map(t => t.title) : [],
// //         userId: user.id // 👈 IMPORTANT: User ID attach kiya
// //       };

// //       await axios.post("http://localhost:8080/api/domain-interview/create", savePayload);
// //       await fetchSavedDomains();
// //       // navigate('/study', { state: { roadmap: roadmapData, domain: domain } }); // Optional: Agar direct wahan bhejna ho

// //     } catch (error) {
// //       console.error("Error:", error);
// //     }
    
// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col">

// //       {/* ======================================================= */}
// //       {/* 🟢 NAVBAR (Added as per request)                        */}
// //       {/* ======================================================= */}
// //       {/* <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
// //         <div className="flex items-center gap-2">
// //           <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold">CC</div>
// //           <span className="text-xl font-bold text-gray-800 tracking-tight">ConceptCraft</span>
// //         </div>

// //         <div className="flex items-center gap-6">
// //           <div className="hidden md:flex items-center gap-2 text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
// //             <User size={16} className="text-indigo-600"/>
// //             <span className="text-sm font-bold text-gray-700">{user ? user.name : "Guest"}</span>
// //           </div>
          
// //           <button 
// //             onClick={handleLogout}
// //             className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition font-bold text-sm"
// //           >
// //             <LogOut size={18} /> Logout
// //           </button>
// //         </div>
// //       </nav> */}

// //       {/* ======================================================= */}
// //       {/* YOUR ORIGINAL CONTENT STARTS HERE                       */}
// //       {/* ======================================================= */}
// //       <div className="flex flex-col items-center py-12 px-4">
      
// //         {/* HEADER SECTION */}
// //         <div className="text-center max-w-3xl mt-6">
// //           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
// //             What You Want to <span className="text-indigo-600">Master ?</span>
// //           </h1>
          
// //           {/* Search Bar */}
// //           <div className="bg-white p-2 rounded-full shadow-lg flex items-center border border-gray-200 transition-shadow hover:shadow-xl">
// //             <Search className="text-gray-400 ml-4" />
// //             <input 
// //               type="text" 
// //               placeholder="Ex: Java Full Stack, MERN Stack, Data Science..." 
// //               className="flex-1 p-3 outline-none text-lg rounded-full"
// //               value={domain}
// //               onChange={(e) => setDomain(e.target.value)}
// //               onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
// //             />
// //             <button 
// //               onClick={handleSearch}
// //               disabled={loading}
// //               className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
// //             >
// //               {loading ? <Loader className="animate-spin size-5" /> : "Generate Path"}
// //             </button>
// //           </div>
// //         </div>

// //         <div className="w-full max-w-5xl border-b border-gray-200 my-12 relative">
// //           <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
// //             YOUR LEARNING & INTERVIEW DASHBOARD
// //           </span>
// //         </div>

// //         {/* ======================================================= */}
// //         {/* 🚀 DOMAIN CARDS SECTION                                 */}
// //         {/* ======================================================= */}
// //         <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
// //           {/* 1. GENERAL INTERVIEW HUB (Static Card) */}
// //           <div 
// //             onClick={() => navigate('/mock-interview', { state: { domain: "General Technical" } })} 
// //             className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 text-white shadow-lg cursor-pointer transform hover:-translate-y-1 transition duration-300 relative overflow-hidden group"
// //           >
// //             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
// //               <Bot size={100} />
// //             </div>
// //             <Bot size={48} className="text-purple-400 mb-4" />
// //             <h3 className="text-2xl font-bold mb-2">General Mock Interview</h3>
// //             <p className="text-gray-400 text-sm mb-6">
// //               Practice generic aptitude and coding questions.
// //             </p>
// //             <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-4 py-2 rounded-lg backdrop-blur-sm hover:bg-white/30 transition">
// //               Start General <ArrowRight size={18} />
// //             </div>
// //           </div>

// //           {/* 2. DYNAMIC SAVED DOMAINS (From Database) */}
// //           {savedDomains.length > 0 ? (
// //             savedDomains.map((item, index) => (
// //               <div key={item.id || index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
                
// //                 <div>
// //                   <div className="flex justify-between items-start mb-4">
// //                     <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
// //                       <BookOpen size={20} />
// //                     </div>
// //                     <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">
// //                       Active
// //                     </span>
// //                   </div>
                  
// //                   <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
// //                     {item.domainName || "Untitled Domain"}
// //                   </h3>
// //                   <p className="text-gray-500 text-xs mt-2 mb-4 line-clamp-2">
// //                     Includes: {item.coveredTopics ? item.coveredTopics.slice(0,3).join(", ") + "..." : "All Topics"}
// //                   </p>
// //                 </div>

// //                 {/* ACTION BUTTONS (SIDE BY SIDE 🟢🟣) */}
// //                 <div className="flex gap-3 mt-4">
                  
// //                   {/* Left Button: MOCK INTERVIEW */}
// //                   <button 
// //                     onClick={() => navigate('/mock-interview', { state: { domain: item.domainName } })}
// //                     className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition flex flex-col items-center justify-center gap-1 shadow-sm text-sm"
// //                     title="Start Interview"
// //                   >
// //                     <Mic size={18} />
// //                     <span>Interview</span>
// //                   </button>

// //                   {/* Right Button: VIEW NOTES/ROADMAP */}
// //                   <button 
// //                     onClick={() => navigate(`/topic/${item.id}`)} 
// //                     className="flex-1 py-3 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl font-bold hover:bg-indigo-100 transition flex flex-col items-center justify-center gap-1 text-sm"
// //                     title="Read Notes"
// //                   >
// //                     <FileText size={18} />
// //                     <span>View Notes</span>
// //                   </button>

// //                 </div>
// //               </div>
// //             ))
// //           ) : (
// //             <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl p-10">
// //               <p>No domains saved yet.</p>
// //             </div>
// //           )}

// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;

// import React, { useState, useEffect } from 'react';
// import { getAiRoadmap } from '../services/api';
// import { Search, Loader, Bot, ArrowRight, BookOpen, Mic, FileText } from 'lucide-react'; 
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Dashboard = () => {
//   const [domain, setDomain] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [savedDomains, setSavedDomains] = useState([]);
//   const navigate = useNavigate();

//   // 1. GET LOGGED IN USER
//   const user = JSON.parse(localStorage.getItem("user"));

//   // 2. CHECK LOGIN & FETCH DATA
//   useEffect(() => {
//     if (!user) {
//       navigate('/login'); // Login nahi hai to wapas bhejo
//     } else {
//       fetchSavedDomains();
//     }
//   }, []);

//   const fetchSavedDomains = async () => {
//     if(!user) return;
//     try {
//       // Sirf iss user ka data laao
//       const response = await axios.get(`http://localhost:8080/api/domain-interview/my-domains/${user.id}`);
//       setSavedDomains(response.data);
//     } catch (error) {
//       console.error("Error loading domains:", error);
//     }
//   };

//   // =================================================================
//   // 🟢 3. MAIN FIX: GENERATE -> SAVE -> REDIRECT TO TOPIC PAGE
//   // =================================================================
//   const handleSearch = async () => {
//     if (!domain.trim()) return;
//     setLoading(true);

//     try {
//       // Step A: AI se Roadmap Data maango
//       const roadmapData = await getAiRoadmap(domain);

//       // Step B: Save karne ke liye Payload banao
//       const savePayload = {
//         domainName: domain,
//         coveredTopics: roadmapData.topics ? roadmapData.topics.map(t => t.title) : [],
//         userId: user.id // User ID lagana zaroori hai
//       };

//       // Step C: Backend me Save karo aur RESPONSE ka wait karo
//       const response = await axios.post("http://localhost:8080/api/domain-interview/create", savePayload);
      
//       // Step D: 🟢 REDIRECT LOGIC (Ye missing tha pehle)
//       // Backend ne jo nayi ID banayi hai, us par user ko le jao
//       if (response.data && response.data.id) {
//         navigate(`/topic/${response.data.id}`);
//       } else {
//         // Fallback: Agar ID nahi mili to list refresh kar do
//         await fetchSavedDomains();
//         setDomain("");
//       }

//     } catch (error) {
//       console.error("Error generating roadmap:", error);
//       alert("Failed to generate roadmap. Please try again.");
//     }
    
//     setLoading(false);
//   };

//   return (
//     <div className="flex flex-col items-center py-12 px-4">
      
//       {/* HEADER SECTION */}
//       <div className="text-center max-w-3xl mt-6">
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
//           What You Want to <span className="text-indigo-600">Master ?</span>
//         </h1>
        
//         {/* Search Bar */}
//         <div className="bg-white p-2 rounded-full shadow-lg flex items-center border border-gray-200 transition-shadow hover:shadow-xl">
//           <Search className="text-gray-400 ml-4" />
//           <input 
//             type="text" 
//             placeholder="Ex: Java Full Stack, MERN Stack, Data Science..." 
//             className="flex-1 p-3 outline-none text-lg rounded-full"
//             value={domain}
//             onChange={(e) => setDomain(e.target.value)}
//             onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
//           />
//           <button 
//             onClick={handleSearch}
//             disabled={loading}
//             className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center gap-2"
//           >
//             {loading ? <Loader className="animate-spin size-5" /> : "Generate Path"}
//           </button>
//         </div>
//       </div>

//       <div className="w-full max-w-5xl border-b border-gray-200 my-12 relative">
//         <span className="absolute left-1/2 -top-3 transform -translate-x-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
//           YOUR LEARNING & INTERVIEW DASHBOARD
//         </span>
//       </div>

//       {/* ======================================================= */}
//       {/* 🚀 DOMAIN CARDS SECTION                                 */}
//       {/* ======================================================= */}
//       <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
//         {/* 1. GENERAL INTERVIEW HUB (Static Card) */}
//         <div 
//           onClick={() => navigate('/mock-interview', { state: { domain: "General Technical" } })} 
//           className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 text-white shadow-lg cursor-pointer transform hover:-translate-y-1 transition duration-300 relative overflow-hidden group"
//         >
//           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
//             <Bot size={100} />
//           </div>
//           <Bot size={48} className="text-purple-400 mb-4" />
//           <h3 className="text-2xl font-bold mb-2">General Mock Interview</h3>
//           <p className="text-gray-400 text-sm mb-6">
//             Practice generic aptitude and coding questions.
//           </p>
//           <div className="flex items-center gap-2 font-bold bg-white/20 w-fit px-4 py-2 rounded-lg backdrop-blur-sm hover:bg-white/30 transition">
//             Start General <ArrowRight size={18} />
//           </div>
//         </div>

//         {/* 2. DYNAMIC SAVED DOMAINS (From Database) */}
//         {savedDomains.length > 0 ? (
//           savedDomains.map((item) => (
//             <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between">
              
//               <div>
//                 <div className="flex justify-between items-start mb-4">
//                   <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
//                     <BookOpen size={20} />
//                   </div>
//                   <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">
//                     Active
//                   </span>
//                 </div>
                
//                 <h3 className="text-xl font-bold text-gray-800 line-clamp-1 capitalize">
//                   {item.domainName}
//                 </h3>
//                 <p className="text-gray-500 text-xs mt-2 mb-4 line-clamp-2">
//                   Includes: {item.coveredTopics ? item.coveredTopics.slice(0,3).join(", ") + "..." : "All Topics"}
//                 </p>
//               </div>

//               {/* ACTION BUTTONS */}
//               <div className="flex gap-3 mt-4">
                
//                 {/* Interview Button */}
//                 <button 
//                   onClick={() => navigate('/mock-interview', { state: { domain: item.domainName } })}
//                   className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition flex flex-col items-center justify-center gap-1 shadow-sm text-sm"
//                 >
//                   <Mic size={18} /> Interview
//                 </button>

//                 {/* View Notes Button */}
//                 <button 
//                   onClick={() => navigate(`/topic/${item.id}`)} 
//                   className="flex-1 py-3 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl font-bold hover:bg-indigo-100 transition flex flex-col items-center justify-center gap-1 text-sm"
//                 >
//                   <FileText size={18} /> Notes
//                 </button>

//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl p-10">
//             <p>No learning paths created yet.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect } from 'react';
import { getAiRoadmap } from '../services/api'; // Ensure this path is correct
import { Search, Loader, ArrowRight, FileText, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedDomains, setSavedDomains] = useState([]); // To show recent history
  const navigate = useNavigate();

  // 1. GET USER
  const user = JSON.parse(localStorage.getItem("user"));

  // 2. CHECK LOGIN & FETCH HISTORY
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchSavedDomains();
    }
  }, []);

  const fetchSavedDomains = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/domain-interview/my-domains/${user.id}`);
      setSavedDomains(response.data);
    } catch (error) {
      console.error("Error loading domains:", error);
    }
  };

  // 3. MAIN SEARCH LOGIC (With Backend Saving)
  const handleSearch = async () => {
    if (!domain.trim()) return;
    setLoading(true);
    try {
      // Step A: Generate via AI
      const roadmapData = await getAiRoadmap(domain);

      // Step B: Save to Database
      const savePayload = {
        domainName: domain,
        coveredTopics: roadmapData.topics ? roadmapData.topics.map(t => t.title) : [],
        userId: user.id
      };

      const response = await axios.post("http://localhost:8080/api/domain-interview/create", savePayload);

      // Step C: Redirect to the persistent Topic Page
      if (response.data && response.data.id) {
        navigate(`/topic/${response.data.id}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("AI Roadmap generation failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      {/* --- CENTER SEARCH SECTION --- */}
      <div className="text-center max-w-3xl w-full z-10">
        
        {/* Greeting */}
        <p className="text-indigo-600 font-medium mb-4 flex items-center justify-center gap-2">
          <Sparkles size={18} /> Hey, {user ? user.username : "Learner"}
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          What do you want to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Master?</span>
        </h1>
        
        <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
          Enter a skill (e.g., "Full Stack Java", "Data Science"). 
          AI will generate a personalized roadmap, video lectures, and notes.
        </p>

        {/* SEARCH BAR */}
        <div className="bg-white p-2 rounded-full shadow-2xl flex items-center border border-gray-200 hover:shadow-indigo-100 transition-all duration-300 transform hover:-translate-y-1">
          <Search className="text-gray-400 ml-4 w-6 h-6" />
          <input 
            type="text" 
            placeholder="Ex: Java Full Stack Developer..." 
            className="flex-1 p-4 outline-none text-lg text-gray-700 placeholder-gray-400 rounded-full bg-transparent"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button 
            onClick={handleSearch}
            disabled={loading}
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition disabled:bg-gray-300 flex items-center gap-2 shadow-lg"
          >
            {loading ? <Loader className="animate-spin" /> : "Generate Path"}
          </button>
        </div>

        {/* --- RECENT HISTORY (Simple List below) --- */}
        {savedDomains.length > 0 && (
          <div className="mt-16 animate-fadeIn">
            <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">Your Recent Paths</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {savedDomains.slice(0, 3).map((item) => (
                <div 
                  key={item.id}
                  onClick={() => navigate(`/topic/${item.id}`)}
                  className="bg-white border border-gray-200 px-5 py-2 rounded-full text-gray-600 cursor-pointer hover:border-indigo-400 hover:text-indigo-600 transition flex items-center gap-2 shadow-sm"
                >
                  <FileText size={14} />
                  <span className="font-medium">{item.domainName}</span>
                  <ArrowRight size={14} className="opacity-50" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;