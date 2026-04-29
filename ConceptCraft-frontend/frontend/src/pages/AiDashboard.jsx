
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { 
//     Search, BookOpen, ArrowRight, Database, 
//     Loader2, Sparkles, Layers, FileText 
// } from "lucide-react";

// const API_URL = "http://localhost:8080/api/ai-learning";

// const AiDashboard = () => {
//   const [domain, setDomain] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [savedPaths, setSavedPaths] = useState([]); 
//   const [filteredPaths, setFilteredPaths] = useState([]);

//   const navigate = useNavigate();

//   // 1. Load History from Database
//   useEffect(() => {
//     fetchSavedPaths();
//   }, []);

//   // 2. Filter Search Logic
//   useEffect(() => {
//     if (domain === "") {
//         setFilteredPaths(savedPaths);
//     } else {
//         setFilteredPaths(savedPaths.filter(p => 
//             p.domain.toLowerCase().includes(domain.toLowerCase())
//         ));
//     }
//   }, [domain, savedPaths]);

//   const fetchSavedPaths = async () => {
//     try {
//         const res = await axios.get(`${API_URL}/all-paths`);
//         // Show newest first
//         setSavedPaths(res.data.reverse()); 
//         setFilteredPaths(res.data.reverse());
//     } catch (err) {
//         console.error("Failed to load saved paths", err);
//     }
//   };

//   // 3. Generate NEW (Calls AI)
//   const handleGenerate = async () => {
//     if (!domain.trim()) return;
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API_URL}/roadmap`, { domain });
//       navigate("/ai-study", { state: { roadmap: res.data } });
//     } catch (error) {
//       console.error("Error generating roadmap:", error);
//       alert("System busy. Try clicking a saved course below!");
//     }
//     setLoading(false);
//   };

//   // 4. Open SAVED Card (Instant Load from DB)
//   const handleContinueLearning = (savedRoadmap) => {
//       // Pura saved object pass kar rahe hai (Modules -> Topics -> Content sab isme hai)
//       navigate("/ai-study", { state: { roadmap: savedRoadmap } });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-8 font-sans">
//       <div className="max-w-6xl mx-auto">
        
//         {/* HEADER */}
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
//             What do you want to learn today?
//           </h1>
//           <p className="text-gray-500">Generate a new roadmap or continue your saved courses.</p>
//         </div>

//         {/* SEARCH BAR */}
//         <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100 flex gap-2 items-center max-w-2xl mx-auto mb-14 relative z-10">
//           <div className="pl-4 text-gray-400">
//              <Search size={22} />
//           </div>
//           <input
//             type="text"
//             placeholder="Search for a skill (e.g., Java Full Stack)..."
//             value={domain}
//             onChange={(e) => setDomain(e.target.value)}
//             className="flex-1 outline-none text-lg text-gray-700 h-12"
//             onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
//           />
//           <button
//             onClick={handleGenerate}
//             disabled={loading || !domain.trim()}
//             className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
//             {loading ? "Generating..." : "Generate"}
//           </button>
//         </div>

//         {/* --- COURSE CARDS SECTION --- */}
//         <div>
//             <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
//                 <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
//                     <BookOpen className="text-indigo-600"/> 
//                     My Courses
//                 </h2>
//                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
//                     {filteredPaths.length} Saved
//                 </span>
//             </div>

//             {filteredPaths.length > 0 ? (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {filteredPaths.map((path) => (
//                         <div 
//                             key={path.id}
//                             onClick={() => handleContinueLearning(path)}
//                             className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group"
//                         >
//                             {/* Card Header (Color Strip) */}
//                             <div className="h-2 w-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                            
//                             <div className="p-6">
//                                 {/* Title */}
//                                 <h3 className="font-bold text-xl text-gray-900 group-hover:text-indigo-600 transition mb-3 line-clamp-1">
//                                     {path.domain}
//                                 </h3>

//                                 {/* Stats (Modules & Topics) */}
//                                 <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
//                                     <div className="flex items-center gap-1">
//                                         <Layers size={16} />
//                                         <span>{path.modules ? path.modules.length : 0} Modules</span>
//                                     </div>
//                                     <div className="flex items-center gap-1">
//                                         <FileText size={16} />
//                                         {/* Simple Logic to count total topics */}
//                                         <span>
//                                             {path.modules 
//                                                 ? path.modules.reduce((acc, m) => acc + (m.topics ? m.topics.length : 0), 0) 
//                                                 : 0} Topics
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* Bottom Action */}
//                                 <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
//                                     <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
//                                         OFFLINE READY
//                                     </span>
//                                     <div className="flex items-center gap-1 text-indigo-600 font-semibold text-sm group-hover:gap-2 transition-all">
//                                         Continue <ArrowRight size={16} />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             ) : (
//                 /* Empty State */
//                 <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
//                     <Database size={48} className="mx-auto mb-4 text-gray-300" />
//                     <h3 className="text-lg font-semibold text-gray-600">No courses saved yet</h3>
//                     <p className="text-gray-400">Search for a topic above to generate your first AI Roadmap.</p>
//                 </div>
//             )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AiDashboard;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { 
    Search, BookOpen, ArrowRight, Database, 
    Loader2, Sparkles, Layers, FileText 
} from "lucide-react";

// Best Practice: Use environment variable or fallback
const API_URL = "http://localhost:8080/api/ai-learning";

const AiDashboard = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedPaths, setSavedPaths] = useState([]); 
  const [filteredPaths, setFilteredPaths] = useState([]);

  const navigate = useNavigate();

  // 1. Load History from Database
  useEffect(() => {
    fetchSavedPaths();
  }, []);

  // 2. Filter Search Logic (Client-Side)
  useEffect(() => {
    if (domain === "") {
        setFilteredPaths(savedPaths);
    } else {
        const lowerDomain = domain.toLowerCase();
        setFilteredPaths(savedPaths.filter(p => 
            p.domain?.toLowerCase().includes(lowerDomain)
        ));
    }
  }, [domain, savedPaths]);

  const fetchSavedPaths = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-paths`);
        // safe reverse (create copy first to avoid mutating state directly if strict mode is on)
        const reversedData = [...res.data].reverse(); 
        setSavedPaths(reversedData);
        setFilteredPaths(reversedData);
    } catch (err) {
        console.error("Failed to load saved paths", err);
        // Optional: Set an error state here to show a UI message
    }
  };

  // 3. Generate NEW (Calls AI)
  const handleGenerate = async () => {
    if (!domain.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/roadmap`, { domain });
      // Redirect to study page with the new data
      navigate("/ai-study", { state: { roadmap: res.data } });
    } catch (error) {
      console.error("Error generating roadmap:", error);
      alert("System busy. Please try again or select a saved course.");
    } finally {
        setLoading(false); // Ensure loading stops even if error occurs
    }
  };

  // 4. Open SAVED Card (Instant Load from DB)
  const handleContinueLearning = (savedRoadmap) => {
      navigate("/ai-study", { state: { roadmap: savedRoadmap } });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
            What do you want to learn today?
          </h1>
          <p className="text-gray-500">Generate a new AI roadmap or continue your saved courses.</p>
        </div>

        {/* SEARCH BAR */}
        <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100 flex gap-2 items-center max-w-2xl mx-auto mb-14 relative z-10 transition-shadow hover:shadow-2xl">
          <div className="pl-4 text-gray-400">
             <Search size={22} />
          </div>
          <input
            type="text"
            placeholder="Search for a skill (e.g., Python, React, Data Science)..."
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="flex-1 outline-none text-lg text-gray-700 h-12 bg-transparent"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !domain.trim()}
            className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* --- COURSE CARDS SECTION --- */}
        <div>
            <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <BookOpen className="text-indigo-600"/> 
                    My Learning Paths
                </h2>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-100 px-3 py-1 rounded-full">
                    {filteredPaths.length} Saved
                </span>
            </div>

            {filteredPaths.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPaths.map((path) => (
                        <div 
                            key={path.id || Math.random()} // Fallback key if ID is missing
                            onClick={() => handleContinueLearning(path)}
                            className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group flex flex-col h-full"
                        >
                            {/* Card Header (Color Strip) */}
                            <div className="h-2 w-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                            
                            <div className="p-6 flex flex-col h-full">
                                {/* Title */}
                                <h3 className="font-bold text-xl text-gray-900 group-hover:text-indigo-600 transition mb-3 line-clamp-1 capitalize">
                                    {path.domain}
                                </h3>

                                {/* Stats (Modules & Topics) */}
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                                        <Layers size={14} className="text-indigo-500" />
                                        <span>{path.modules?.length || 0} Modules</span>
                                    </div>
                                    <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                                        <FileText size={14} className="text-purple-500" />
                                        <span>
                                            {path.modules 
                                                ? path.modules.reduce((acc, m) => acc + (m.topics?.length || 0), 0) 
                                                : 0} Topics
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom Action */}
                                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-50">
                                    <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded tracking-wide">
                                        READY
                                    </span>
                                    <div className="flex items-center gap-1 text-indigo-600 font-semibold text-sm group-hover:gap-2 transition-all">
                                        Start <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                /* Empty State */
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Database size={32} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700">No courses saved yet</h3>
                    <p className="text-gray-400 max-w-sm mx-auto mt-2">
                        Enter a topic in the search bar above to generate your first AI-powered roadmap.
                    </p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AiDashboard;