

// // import React, { useState } from 'react';
// // import { useLocation, useNavigate } from 'react-router-dom';
// // import axios from 'axios';
// // import { Calculator, Code, Brain, ArrowRight, Loader, Search, Sparkles } from 'lucide-react';

// // const MockInterviewHub = () => {
// //   const location = useLocation();
// //   const navigate = useNavigate();
  
// //   // 1. Initial Domain (Dashboard se aaya hua ya default)
// //   const initialDomain = location.state?.domain || "General Software Engineering";
  
// //   // 2. State for Search Input & Final Target Domain
// //   const [searchInput, setSearchInput] = useState(initialDomain);
// //   const [targetDomain, setTargetDomain] = useState(initialDomain);
// //   const [loading, setLoading] = useState(false);

// //   // --- SEARCH HANDLER ---
// //   const handleSearch = (e) => {
// //     e.preventDefault(); // Page reload rokne ke liye
// //     if (!searchInput.trim()) return;
    
// //     // User ne naya domain search kiya, ab target update karo
// //     setTargetDomain(searchInput);
// //     // Optional: User ko visual feedback milta hai ki domain change ho gaya
// //   };

// //   // --- START INTERVIEW LOGIC ---
// //   const startRound = async (roundType) => {
// //     setLoading(true);
// //     try {
// //       // API call me ab 'targetDomain' jayega (Jo search kiya gaya hai)
// //       const response = await axios.get(`http://localhost:8080/api/mock-interview/start?domain=${targetDomain}&type=${roundType}`);
      
// //       navigate('/interview-exam', { 
// //         state: { 
// //           questions: response.data, 
// //           type: roundType,
// //           domain: targetDomain
// //         } 
// //       });
// //     } catch (error) {
// //       console.error("Error starting round:", error);
// //       alert("Failed to generate questions. Please try again.");
// //     }
// //     setLoading(false);
// //   };

// //   if (loading) return (
// //     <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
// //       <Loader className="animate-spin text-purple-600 mb-4" size={48} />
// //       <h2 className="text-2xl font-bold text-gray-800">Setting up Interview Panel...</h2>
// //       <p className="text-gray-500 mt-2">
// //         Hiring Manager is preparing questions for <span className="font-bold text-purple-600">{targetDomain}</span>...
// //       </p>
// //     </div>
// //   );

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      
// //       {/* HEADER & SEARCH SECTION */}
// //       <div className="max-w-4xl w-full text-center mb-10 mt-8">
// //         <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
// //           Mock Interview <span className="text-purple-600">Hub</span>
// //         </h1>
        
// //         {/* 🔍 SEARCH BAR (New Feature) */}
// //         <div className="max-w-2xl mx-auto">
// //           <form onSubmit={handleSearch} className="relative flex items-center">
// //             <Search className="absolute left-4 text-gray-400" size={20} />
// //             <input 
// //               type="text" 
// //               value={searchInput}
// //               onChange={(e) => setSearchInput(e.target.value)}
// //               placeholder="Enter Job Role (e.g., React Developer, Data Scientist)..."
// //               className="w-full pl-12 pr-32 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none text-lg"
// //             />
// //             <button 
// //               type="submit"
// //               className="absolute right-2 bg-gray-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-black transition text-sm"
// //             >
// //               Update Domain
// //             </button>
// //           </form>
          
// //           {/* Current Selection Indicator */}
// //           <p className="mt-4 text-gray-500 text-sm flex items-center justify-center gap-2">
// //             <Sparkles size={16} className="text-yellow-500"/>
// //             Current Target: <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded">{targetDomain}</span>
// //           </p>
// //         </div>
// //       </div>

// //       {/* ROUNDS SELECTION CARDS */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        
// //         {/* ROUND 1: APTITUDE */}
// //         <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all group cursor-pointer" onClick={() => startRound('APTITUDE')}>
// //           <div className="h-14 w-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition">
// //             <Calculator />
// //           </div>
// //           <h2 className="text-xl font-bold text-gray-800 mb-2">Round 1: Aptitude</h2>
// //           <p className="text-gray-500 text-sm mb-6">
// //             Logical reasoning and quantitative analysis questions tailored for <b>{targetDomain}</b>.
// //           </p>
// //           <div className="text-blue-600 font-bold flex items-center gap-2 text-sm group-hover:underline">
// //             Start Round <ArrowRight size={16} />
// //           </div>
// //         </div>

// //         {/* ROUND 2: DSA */}
// //         <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-orange-300 transition-all group cursor-pointer" onClick={() => startRound('DSA')}>
// //           <div className="h-14 w-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition">
// //             <Code />
// //           </div>
// //           <h2 className="text-xl font-bold text-gray-800 mb-2">Round 2: Coding</h2>
// //           <p className="text-gray-500 text-sm mb-6">
// //             Data Structures & Algorithms problem. Write code to solve a challenge relevant to <b>{targetDomain}</b>.
// //           </p>
// //           <div className="text-orange-600 font-bold flex items-center gap-2 text-sm group-hover:underline">
// //             Start Round <ArrowRight size={16} />
// //           </div>
// //         </div>

// //         {/* ROUND 3: THEORY */}
// //         <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-purple-300 transition-all group cursor-pointer" onClick={() => startRound('THEORY')}>
// //           <div className="h-14 w-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition">
// //             <Brain />
// //           </div>
// //           <h2 className="text-xl font-bold text-gray-800 mb-2">Round 3: Technical</h2>
// //           <p className="text-gray-500 text-sm mb-6">
// //             Deep dive into concepts, architecture, and "Why" questions for <b>{targetDomain}</b> roles.
// //           </p>
// //           <div className="text-purple-600 font-bold flex items-center gap-2 text-sm group-hover:underline">
// //             Start Round <ArrowRight size={16} />
// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default MockInterviewHub;

// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { Calculator, Code, Brain, ArrowRight, Loader, Search, Sparkles, Clock, ChevronRight, X } from 'lucide-react';

// const MockInterviewHub = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   // 1. Initial Domain Setup
//   const initialDomain = location.state?.domain || "General Software Engineering";
  
//   const [searchInput, setSearchInput] = useState(initialDomain);
//   const [targetDomain, setTargetDomain] = useState(initialDomain);
//   const [loading, setLoading] = useState(false);

//   // History State
//   const [history, setHistory] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedResult, setSelectedResult] = useState(null);

//   // 2. FETCH HISTORY (Jab bhi targetDomain change ho)
//   useEffect(() => {
//     if(targetDomain) {
//       axios.get(`http://localhost:8080/api/mock-interview/history/${targetDomain}`)
//         .then(res => setHistory(res.data))
//         .catch(err => console.log("No history found for this domain"));
//     }
//   }, [targetDomain]);

//   // 3. SEARCH HANDLER
//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (!searchInput.trim()) return;
//     setTargetDomain(searchInput); // Domain update karo
//   };

//   // 4. START INTERVIEW
//   const startRound = async (roundType) => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`http://localhost:8080/api/mock-interview/start?domain=${targetDomain}&type=${roundType}`);
      
//       navigate('/interview-exam', { 
//         state: { 
//           questions: response.data, 
//           type: roundType,
//           domain: targetDomain
//         } 
//       });
//     } catch (error) {
//       console.error("Error starting round:", error);
//       alert("Failed to connect to AI Service. Please ensure backend is running.");
//     }
//     setLoading(false);
//   };

//   if (loading) return (
//     <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
//       <Loader className="animate-spin text-purple-600 mb-4" size={48} />
//       <h2 className="text-2xl font-bold text-gray-800">Preparing Interview...</h2>
//       <p className="text-gray-500 mt-2">Hiring Manager is setting up questions for <span className="font-bold text-purple-600">{targetDomain}</span></p>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      
//       {/* HEADER & SEARCH */}
//       <div className="max-w-4xl w-full text-center mb-12 mt-6">
//         <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
//           Mock Interview <span className="text-purple-600">Hub</span>
//         </h1>
        
//         <div className="max-w-xl mx-auto relative">
//           <form onSubmit={handleSearch} className="flex items-center">
//             <Search className="absolute left-4 text-gray-400" size={20} />
//             <input 
//               type="text" 
//               value={searchInput}
//               onChange={(e) => setSearchInput(e.target.value)}
//               placeholder="Enter Role (e.g., React Dev, Python Dev)..."
//               className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none text-lg"
//             />
//             <button type="submit" className="absolute right-2 bg-black text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-gray-800 transition">
//               Update
//             </button>
//           </form>
          
//           <p className="mt-4 text-gray-500 text-sm flex items-center justify-center gap-2">
//             <Sparkles size={16} className="text-yellow-500"/>
//             Target Role: <span className="font-bold text-gray-800 bg-gray-200 px-2 py-0.5 rounded">{targetDomain}</span>
//           </p>
//         </div>
//       </div>

//       {/* ROUNDS CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mb-16">
//         {[
//           { id: 'APTITUDE', title: 'Aptitude Round', desc: 'Logical & Quant MCQs', icon: <Calculator/>, color: 'blue' },
//           { id: 'DSA', title: 'Coding Round', desc: 'Data Structures Problems', icon: <Code/>, color: 'orange' },
//           { id: 'THEORY', title: 'Technical Round', desc: 'Core Concepts & Theory', icon: <Brain/>, color: 'purple' }
//         ].map((round) => (
//           <div key={round.id} onClick={() => startRound(round.id)} 
//             className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl hover:border-${round.color}-300 group`}>
//             <div className={`h-14 w-14 bg-${round.color}-50 text-${round.color}-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition`}>
//               {round.icon}
//             </div>
//             <h2 className="text-xl font-bold text-gray-800 mb-2">{round.title}</h2>
//             <p className="text-gray-500 text-sm mb-6">{round.desc} for {targetDomain}.</p>
//             <div className={`text-${round.color}-600 font-bold flex items-center gap-2 text-sm`}>
//               Start Now <ArrowRight size={16} />
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* HISTORY SECTION */}
//       <div className="max-w-4xl w-full">
//         <div className="flex items-center gap-3 mb-6 border-b pb-4">
//           <Clock className="text-gray-400"/>
//           <h2 className="text-2xl font-bold text-gray-800">Attempt History</h2>
//         </div>

//         {history.length > 0 ? (
//           <div className="space-y-4">
//             {history.map((item) => (
//               <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition">
//                 <div>
//                   <h4 className="font-bold text-gray-800 text-lg">{item.roundType} Round</h4>
//                   <p className="text-gray-500 text-xs">Date: {new Date(item.createdAt).toLocaleDateString()} • {new Date(item.createdAt).toLocaleTimeString()}</p>
//                 </div>
//                 <div className="flex items-center gap-6">
//                   <div className="text-right">
//                     <span className="block text-2xl font-bold text-purple-600">{item.totalScore}</span>
//                     <span className="text-xs text-gray-400 font-bold uppercase">Score</span>
//                   </div>
//                   <button 
//                     onClick={() => { setSelectedResult(item); setShowModal(true); }}
//                     className="h-10 w-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-purple-100 hover:text-purple-600 transition"
//                   >
//                     <ChevronRight size={20}/>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center p-10 bg-white rounded-xl border border-dashed border-gray-300">
//             <p className="text-gray-400">No interviews taken yet for <b>{targetDomain}</b>.</p>
//             <p className="text-sm text-gray-400">Start a round above to build your history!</p>
//           </div>
//         )}
//       </div>

//       {/* DETAILS MODAL */}
//       {showModal && selectedResult && (
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
//           <div className="bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in-95">
//             <div className="sticky top-0 bg-white p-6 border-b flex justify-between items-center z-10">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800">{selectedResult.roundType} Review</h2>
//                 <p className="text-sm text-gray-500">{new Date(selectedResult.createdAt).toLocaleString()}</p>
//               </div>
//               <button onClick={() => setShowModal(false)} className="bg-gray-100 p-2 rounded-full hover:bg-red-100 hover:text-red-600 transition">
//                 <X size={20}/>
//               </button>
//             </div>
            
//             <div className="p-6 space-y-6">
//               {/* JSON Parse kar ke display karna */}
//               {JSON.parse(selectedResult.jsonContent).map((q, idx) => (
//                 <div key={idx} className="bg-gray-50 p-5 rounded-xl border border-gray-200">
//                   <div className="flex justify-between mb-3">
//                     <span className="font-bold text-gray-400 text-xs uppercase">Question {idx+1}</span>
//                     <span className={`text-xs font-bold px-2 py-1 rounded ${q.score > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//                       {q.score} Pts
//                     </span>
//                   </div>
//                   <p className="font-bold text-gray-800 mb-3" dangerouslySetInnerHTML={{__html: q.question}}></p>
                  
//                   <div className="mb-3">
//                     <p className="text-xs text-gray-500 uppercase font-bold mb-1">Your Answer:</p>
//                     <p className="text-sm text-gray-700 bg-white p-3 rounded border">{q.userAnswer}</p>
//                   </div>
                  
//                   <div className="bg-blue-50 p-3 rounded border border-blue-100 text-sm">
//                     <p className="text-blue-800 mb-2">🤖 <b>AI Feedback:</b> {q.aiFeedback}</p>
//                     <p className="text-gray-600 italic">💡 <b>Ideal Answer:</b> {q.idealAnswer}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// export default MockInterviewHub;

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calculator, Code, Brain, ArrowRight, Loader, Search, Sparkles, Clock, ChevronRight, X, Trash2 } from 'lucide-react';

const MockInterviewHub = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // =================================================================
  // 🧠 SMART MEMORY LOGIC (Fix for "General Technical" issue)
  // =================================================================
  // Priority 1: Agar Dashboard se abhi click karke aaye ho (location.state)
  // Priority 2: Agar pehle kabhi search kiya tha (localStorage)
  // Priority 3: Default "General Software Engineering"
  const getInitialDomain = () => {
    if (location.state?.domain) {
      return location.state.domain;
    }
    return localStorage.getItem("lastInterviewDomain") || "Software Engineering";
  };
  
  const [targetDomain, setTargetDomain] = useState(getInitialDomain);
  const [searchInput, setSearchInput] = useState(getInitialDomain);
  
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  // 1. SAVE TO MEMORY (Jab bhi domain change ho, browser me save kar lo)
  useEffect(() => {
    localStorage.setItem("lastInterviewDomain", targetDomain);
    setSearchInput(targetDomain); // Search box ko bhi sync rakho
  }, [targetDomain]);

  // 2. FETCH HISTORY
  // useEffect(() => {
  //   if(targetDomain) {
  //     axios.get(`http://localhost:8080/api/mock-interview/history/${targetDomain}`)
  //       .then(res => setHistory(res.data))
  //       .catch(err => console.log("No history found"));
  //   }
  // }, [targetDomain]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    
    if(targetDomain && user) {
      // URL change kiya: /history/{userId}/{domain}
      axios.get(`http://localhost:8080/api/mock-interview/history/${user.id}/${targetDomain}`)
        .then(res => setHistory(res.data))
        .catch(err => console.log("No history found"));
    }
  }, [targetDomain]);

  // 3. SEARCH HANDLER
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setTargetDomain(searchInput); 
  };

  // 4. START INTERVIEW
  const startRound = async (roundType) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8080/api/mock-interview/start?domain=${targetDomain}&type=${roundType}`);
      
      navigate('/interview-exam', { 
        state: { 
          questions: response.data, 
          type: roundType,
          domain: targetDomain
        } 
      });
    } catch (error) {
      console.error("Error starting round:", error);
      alert("Failed to connect to AI Service. Check Backend.");
    }
    setLoading(false);
  };

  // 5. CLEAR HISTORY (Optional Helper)
  const clearHistory = () => {
    if(window.confirm("Are you sure you want to clear history for this domain?")) {
        // Backend API call can be added here
        setHistory([]);
    }
  }

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
      <Loader className="animate-spin text-purple-600 mb-4" size={48} />
      <h2 className="text-2xl font-bold text-gray-800">Preparing Interview...</h2>
      <p className="text-gray-500 mt-2">Setting up questions for <span className="font-bold text-purple-600">{targetDomain}</span></p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      
      {/* HEADER & SEARCH */}
      <div className="max-w-4xl w-full text-center mb-12 mt-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          Mock Interview <span className="text-purple-600">Hub</span>
        </h1>
        
        <div className="max-w-xl mx-auto relative">
          <form onSubmit={handleSearch} className="flex items-center">
            <Search className="absolute left-4 text-gray-400" size={20} />
            <input 
              type="text" 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Enter Role (e.g., Java Developer)..."
              className="w-full pl-12 pr-24 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none text-lg transition-all"
            />
            <button type="submit" className="absolute right-2 bg-gray-900 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-black transition">
              Update
            </button>
          </form>
          
          <div className="mt-4 flex justify-center items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
            <Sparkles size={16} className="text-yellow-500"/>
            <span className="text-gray-500 text-sm">Current Target:</span>
            <span className="font-bold text-gray-800 bg-purple-100 text-purple-700 px-3 py-1 rounded-full border border-purple-200">
              {targetDomain}
            </span>
          </div>
        </div>
      </div>

      {/* ROUNDS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mb-16">
        {[
          { id: 'APTITUDE', title: 'Aptitude Round', desc: 'Logical & Quant MCQs', icon: <Calculator/>, color: 'blue' },
          { id: 'DSA', title: 'Coding Round', desc: 'Data Structures Problems', icon: <Code/>, color: 'orange' },
          { id: 'THEORY', title: 'Technical Round', desc: 'Core Concepts & Theory', icon: <Brain/>, color: 'purple' }
        ].map((round) => (
          <div key={round.id} onClick={() => startRound(round.id)} 
            className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl hover:border-${round.color}-300 group relative overflow-hidden`}
          >
            <div className={`h-14 w-14 bg-${round.color}-50 text-${round.color}-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition`}>
              {round.icon}
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{round.title}</h2>
            <p className="text-gray-500 text-sm mb-6">{round.desc} for {targetDomain}.</p>
            <div className={`text-${round.color}-600 font-bold flex items-center gap-2 text-sm`}>
              Start Now <ArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>

      {/* HISTORY SECTION */}
      <div className="max-w-4xl w-full">
        <div className="flex justify-between items-end mb-6 border-b pb-4">
          <div className="flex items-center gap-3">
            <Clock className="text-gray-400"/>
            <h2 className="text-2xl font-bold text-gray-800">Attempt History</h2>
          </div>
          {history.length > 0 && (
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{history.length} Attempts</span>
          )}
        </div>

        {history.length > 0 ? (
          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition group">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg group-hover:text-purple-700 transition">{item.roundType} Round</h4>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(item.createdAt).toLocaleDateString(undefined, {weekday:'short', year:'numeric', month:'short', day:'numeric'})} 
                    {' • '} 
                    {new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="block text-2xl font-bold text-gray-800">{item.totalScore}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Score</span>
                  </div>
                  <button 
                    onClick={() => { setSelectedResult(item); setShowModal(true); }}
                    className="h-10 w-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-purple-100 hover:text-purple-600 transition"
                  >
                    <ChevronRight size={20}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-12 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="bg-gray-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <Clock size={32}/>
            </div>
            <p className="text-gray-500 font-medium">No interviews yet for <b>{targetDomain}</b>.</p>
            <p className="text-sm text-gray-400 mt-1">Start a round above to track your progress!</p>
          </div>
        )}
      </div>

      {/* DETAILS MODAL */}
      {showModal && selectedResult && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity">
          <div className="bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in-95 flex flex-col">
            
            {/* Modal Header */}
            <div className="sticky top-0 bg-white p-6 border-b flex justify-between items-center z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedResult.roundType} Review</h2>
                <div className="flex gap-2 mt-1">
                    <span className="text-xs font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded">{targetDomain}</span>
                    <span className="text-xs text-gray-500">{new Date(selectedResult.createdAt).toLocaleString()}</span>
                </div>
              </div>
              <button onClick={() => setShowModal(false)} className="bg-gray-100 p-2 rounded-full hover:bg-red-100 hover:text-red-600 transition">
                <X size={20}/>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 space-y-6 bg-gray-50/50 flex-1">
              {JSON.parse(selectedResult.jsonContent).map((q, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between mb-4">
                    <span className="font-bold text-gray-400 text-xs uppercase tracking-wider">Question {idx+1}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${q.score > 5 ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-600'}`}>
                      {q.score}/10
                    </span>
                  </div>
                  
                  {/* Question HTML handling */}
                  <div className="font-bold text-gray-800 mb-4 prose prose-sm max-w-none" 
                       dangerouslySetInnerHTML={{__html: q.question}}>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-[10px] text-gray-400 uppercase font-bold mb-1 tracking-wider">Your Answer</p>
                    <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 font-mono whitespace-pre-wrap">
                        {q.userAnswer}
                    </div>
                  </div>
                  
                  <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 text-sm">
                    <div className="mb-2">
                        <span className="font-bold text-blue-700 block mb-1">🤖 AI Feedback</span>
                        <p className="text-gray-700 leading-relaxed">{q.aiFeedback}</p>
                    </div>
                    <div className="pt-2 border-t border-blue-100 mt-2">
                        <span className="font-bold text-gray-500 text-xs uppercase block mb-1">💡 Ideal Answer</span>
                        <p className="text-gray-600 italic">{q.idealAnswer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MockInterviewHub;