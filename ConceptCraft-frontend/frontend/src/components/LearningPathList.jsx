// import React, { useEffect, useState } from 'react';
// import { getLearningPaths } from '../services/api'; // Import service

// const LearningPathList = () => {
//     const [paths, setPaths] = useState([]);

//     useEffect(() => {
//         // Backend se data fetch karna
//         getLearningPaths().then(data => {
//             setPaths(data);
//         }).catch(err => console.error("Error fetching paths:", err));
//     }, []);

//     return (
//         <div className="container">
//             <h2>Available Learning Paths</h2>
//             <div className="grid">
//                 {paths.map((path) => (
//                     <div key={path.id} className="card">
//                         <h3>{path.title}</h3>
//                         <p>{path.description}</p>
//                         {/* Modules backend se list ke andar aayenge agar fetch kiye to */}
//                         <button>Start Learning</button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default LearningPathList;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// --- PAGES ---
import Dashboard from './pages/Dashboard'; // <--- YAHAN CHANGE KIYA HAI
import TopicViewer from './components/TopicViewer';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        
        {/* LEFT SIDEBAR (Hidden on mobile) */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-full shadow-sm z-10">
            <Sidebar />
        </aside>

        {/* RIGHT MAIN CONTENT */}
        <div className="flex-1 flex flex-col h-full relative">
            
            {/* TOP NAVBAR */}
            <header className="h-16 bg-white border-b border-gray-200 w-full z-20">
                <Navbar />
            </header>

            {/* SCROLLABLE AREA */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                <div className="container mx-auto">
                    <Routes>
                        {/* Root URL ab Dashboard dikhayega */}
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        
                        {/* Dashboard Page Use Ho Raha Hai */}
                        <Route path="/dashboard" element={<Dashboard />} />
                        
                        {/* Study Page */}
                        <Route path="/topic/:id" element={<TopicViewer />} />
                    </Routes>
                </div>
            </main>

        </div>
      </div>
    </Router>
  );
}

export default App;