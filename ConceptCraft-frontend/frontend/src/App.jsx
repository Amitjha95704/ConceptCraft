
// // // // // import React from 'react';
// // // // // import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// // // // // // Components
// // // // // import Navbar from './components/Navbar';
// // // // // import Sidebar from './components/Sidebar';

// // // // // // Pages
// // // // // import HomePage from './pages/HomePage';
// // // // // import Dashboard from './pages/Dashboard';
// // // // // import TopicViewer from './components/TopicViewer';
// // // // // import AiStudyPage from './pages/AiStudyPage';

// // // // // const App = () => {
// // // // //   return (
// // // // //     <Router>
// // // // //       <div className="flex flex-col h-screen bg-gray-50">
// // // // //         {/* 1. Navbar hamesha top par */}
// // // // //         <Navbar />

// // // // //         {/* 2. Routes Config */}
// // // // //         <Routes>
          
// // // // //           {/* Home Route - No Sidebar */}
// // // // //           <Route path="/" element={<HomePage />} />

// // // // //           {/* Dashboard Route - No Sidebar */}
// // // // //           <Route path="/dashboard" element={<Dashboard />} />
// // // // //           <Route path="/study" element={<AiStudyPage />} />

// // // // //         <Route path="/topic/:id" element={
// // // // //             <div className="flex flex-1 overflow-hidden">
// // // // //               <Sidebar />
// // // // //               <main className="flex-1 overflow-y-auto bg-gray-50">
// // // // //                 <TopicViewer />
// // // // //               </main>
// // // // //             </div>
// // // // //           } />

// // // // //         </Routes>
// // // // //       </div>
// // // // //     </Router>
// // // // //   );
// // // // // };

// // // // // export default App;

// // // // import React from 'react';
// // // // import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

// // // // // Components
// // // // import Navbar from './components/Navbar';
// // // // import Sidebar from './components/Sidebar';

// // // // // Pages
// // // // import HomePage from './pages/HomePage';
// // // // import Dashboard from './pages/Dashboard';
// // // // import TopicViewer from './components/TopicViewer';
// // // // import AiStudyPage from './pages/AiStudyPage';
// // // // import AiDashboard from './pages/AiDashboard';

// // // // // --- LAYOUT COMPONENT ---
// // // // // This wrapper forces the Navbar to appear ONLY on specific pages
// // // // const NavbarLayout = () => {
// // // //   return (
// // // //     <div className="flex flex-col h-screen">
// // // //       <Navbar />
// // // //       <div className="flex-1 overflow-y-auto bg-gray-50">
// // // //         <Outlet /> {/* Child pages (Home, Dashboard) will render here */}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // const App = () => {
// // // //   return (
// // // //     <Router>
// // // //       <Routes>

// // // //         {/* GROUP 1: Pages WITH Navbar */}
// // // //         <Route element={<NavbarLayout />}>
// // // //           <Route path="/" element={<HomePage />} />
// // // //           <Route path="/dashboard" element={<Dashboard />} />
// // // //           <Route path="/ai-dashboard" element={<AiDashboard />} />
// // // //         </Route>

// // // //         {/* GROUP 2: Pages WITHOUT Navbar (Full Screen Mode) */}
// // // //         {/* The Study Page needs maximum space for reading */}
// // // //         <Route path="/ai-study" element={<AiStudyPage />} />

// // // //         <Route path="/study" element={<AiStudyPage />} />

// // // //         {/* GROUP 3: Legacy Topic Viewer (With Sidebar) */}
// // // //         <Route path="/topic/:id" element={
// // // //           <div className="flex flex-col h-screen bg-gray-50">
// // // //             <Navbar />
// // // //             <div className="flex flex-1 overflow-hidden">
// // // //               <Sidebar />
// // // //               <main className="flex-1 overflow-y-auto bg-gray-50">
// // // //                 <TopicViewer />
// // // //               </main>
// // // //             </div>
// // // //           </div>
// // // //         } />

// // // //       </Routes>
// // // //     </Router>
// // // //   );
// // // // };

// // // // export default App;

// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

// // // --- COMPONENTS ---
// // import Navbar from './components/Navbar';
// // import Sidebar from './components/Sidebar';
// // import TopicViewer from './components/TopicViewer';
// // import CompanyInterviewPrep from './components/CompanyInterviewPrep'; // ✅ NEW COMPONENT

// // // --- PAGES ---
// // import HomePage from './pages/HomePage';
// // import Dashboard from './pages/Dashboard';
// // import AiDashboard from './pages/AiDashboard';
// // import AiStudyPage from './pages/AiStudyPage';

// // // ✅ NEW IMPORTS
// // import MockInterviewHub from './pages/MockInterviewHub';
// // import InterviewExamPage from './pages/InterviewExamPage';

// // // =============================================================
// // // LAYOUT 1: NAVBAR ONLY (For Dashboard, Home)
// // // =============================================================
// // const NavbarLayout = () => {
// //   return (
// //     <div className="flex flex-col h-screen">
// //       <Navbar />
// //       <div className="flex-1 overflow-y-auto bg-gray-50">
// //         <Outlet />
// //       </div>
// //     </div>
// //   );
// // };

// // // =============================================================
// // // LAYOUT 2: NAVBAR + SIDEBAR (For Course Content)
// // // =============================================================
// // const SidebarLayout = () => {
// //   return (
// //     <div className="flex flex-col h-screen bg-gray-50">
// //       <Navbar />
// //       <div className="flex flex-1 overflow-hidden">
// //         {/* Sidebar Left Side Par */}
// //         <Sidebar /> 
        
// //         {/* Main Content Right Side Par (Topic ya Interview Prep) */}
// //         <main className="flex-1 overflow-y-auto bg-gray-50">
// //           <Outlet /> 
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // // =============================================================
// // // MAIN APP COMPONENT
// // // =============================================================
// // const App = () => {
// //   return (
// //     <Router>
// //       <Routes>

// //         {/* --- GROUP 1: GENERAL PAGES (Navbar Only) --- */}
// //         <Route element={<NavbarLayout />}>
// //           <Route path="/" element={<HomePage />} />
// //           <Route path="/dashboard" element={<Dashboard />} />
// //           <Route path="/ai-dashboard" element={<AiDashboard />} />
// //         </Route>

// //         {/* --- GROUP 2: FULL SCREEN PAGES (No Navbar) --- */}
// //         <Route path="/ai-study" element={<AiStudyPage />} />
// //         <Route path="/study" element={<AiStudyPage />} /> {/* Fix for redirect error */}

// //         {/* --- GROUP 3: COURSE LEARNING AREA (Navbar + Sidebar) --- */}
// //         <Route element={<SidebarLayout />}>
          
// //           {/* 1. Existing Topic Viewer */}
// //           <Route path="/topic/:id" element={<TopicViewer />} />
          
// //           {/* 2. ✅ NEW: Company Wise Interview Prep Page */}
// //           {/* Yeh tab khulega jab aap Sidebar ke naye button par click karenge */}
// //           <Route path="/domain/:id/interview-prep" element={<CompanyInterviewPrep />} />

// //           {/* ✅ NEW MOCK INTERVIEW ROUTES (Full Screen rakhna better hai) */}
// //         <Route path="/mock-interview" element={<MockInterviewHub />} />
// //         <Route path="/interview-exam" element={<InterviewExamPage />} />

// //         </Route>

// //       </Routes>
// //     </Router>
// //   );
// // };

// // export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// // --- PAGE IMPORTS ---
// import Signup from './pages/Signup';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import MockInterviewHub from './pages/MockInterviewHub';
// import InterviewExamPage from './pages/InterviewExamPage';
// import TopicViewer from './components/TopicViewer';
// import AiDashboard from './pages/AiDashboard';

// // --- COMPONENT IMPORTS (Navbar & Sidebar) ---
// // Ensure karein ki ye components 'components' folder me hain
// import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';

// // =================================================================
// // 🔒 PROTECTED ROUTE (With Sidebar & Navbar Layout)
// // =================================================================
// // Ye check karega:
// // 1. User Login hai ya nahi? (Nahi hai to Login bhejo)
// // 2. Agar Login hai, to SIDEBAR aur NAVBAR ke saath Page dikhao.
// const ProtectedRoute = ({ children }) => {
//   const user = JSON.parse(localStorage.getItem("user"));
  
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
  
//   // 🟢 LAYOUT STRUCTURE:
//   // Left: Sidebar | Right: (Top: Navbar, Bottom: Page Content)
//   return (
//     <div className="flex h-screen bg-gray-50 overflow-hidden">
      
//       {/* 1. SIDEBAR (Left Side) */}
//       <Sidebar /> 

//       <div className="flex-1 flex flex-col overflow-hidden">
        
//         {/* 2. NAVBAR (Top Header) */}
//         <Navbar user={user} /> 

//         {/* 3. MAIN PAGE CONTENT (Scrollable) */}
//         <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// // =================================================================
// // 🔓 PUBLIC ROUTE (No Sidebar/Navbar)
// // =================================================================
// const PublicRoute = ({ children }) => {
//   const user = JSON.parse(localStorage.getItem("user"));
  
//   if (user) {
//     return <Navigate to="/dashboard" replace />;
//   }
  
//   // Login/Signup page bina Navbar/Sidebar ke dikhenge
//   return children;
// };

// function App() {
//   return (
//     <Router>
//       <Routes>
        
//         {/* ======================================================= */}
//         {/* 🟢 PUBLIC ZONE (No Sidebar/Navbar)                      */}
//         {/* ======================================================= */}
        
//         <Route path="/" element={<PublicRoute><Signup /></PublicRoute>} />
//         <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
//         <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

//         {/* ======================================================= */}
//         {/* 🔴 PROTECTED ZONE (With Sidebar & Navbar)               */}
//         {/* ======================================================= */}

//         <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        
//         <Route path="/topic/:id" element={<ProtectedRoute><TopicViewer /></ProtectedRoute>} />
        
//         <Route path="/mock-interview" element={<ProtectedRoute><MockInterviewHub /></ProtectedRoute>} />
        
//         <Route path="/interview-exam" element={<ProtectedRoute><InterviewExamPage /></ProtectedRoute>} />
        
//         <Route path="/ai-dashboard" element={<ProtectedRoute><AiDashboard /></ProtectedRoute>} />

//         {/* ======================================================= */}
//         {/* 🚫 ERROR HANDLING                                       */}
//         {/* ======================================================= */}
//         <Route path="*" element={<Navigate to="/" />} />

//       </Routes>
//     </Router>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// --- PAGE IMPORTS ---
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MockInterviewHub from './pages/MockInterviewHub';
import InterviewExamPage from './pages/InterviewExamPage';
import TopicViewer from './components/TopicViewer';
import AiDashboard from './pages/AiDashboard';
import AiStudyPage from './pages/AiStudyPage';


// --- COMPONENT IMPORTS ---
// 🔴 Sidebar Import Hata Diya
import Navbar from './components/Navbar'; 

// =================================================================
// 🔒 PROTECTED ROUTE (Only Navbar, No Sidebar)
// =================================================================
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  // 🟢 LAYOUT STRUCTURE (Top to Bottom):
  // 1. Navbar (Top)
  // 2. Page Content (Full Width)
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* Top Header */}
      <Navbar user={user} /> 

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6">
        {children}
      </main>

    </div>
  );
};

// =================================================================
// 🔓 PUBLIC ROUTE (No Navbar)
// =================================================================
const PublicRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        
        {/* ======================================================= */}
        {/* 🟢 PUBLIC ZONE (Login/Signup - Full Screen)             */}
        {/* ======================================================= */}
        
        <Route path="/" element={<PublicRoute><Signup /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

        {/* ======================================================= */}
        {/* 🔴 PROTECTED ZONE (With Navbar Only)                    */}
        {/* ======================================================= */}

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        
        <Route path="/topic/:id" element={<ProtectedRoute><TopicViewer /></ProtectedRoute>} />
        
        <Route path="/mock-interview" element={<ProtectedRoute><MockInterviewHub /></ProtectedRoute>} />
        
        <Route path="/interview-exam" element={<ProtectedRoute><InterviewExamPage /></ProtectedRoute>} />
        
        <Route path="/ai-dashboard" element={<ProtectedRoute><AiDashboard /></ProtectedRoute>} />

        <Route 
          path="/ai-study" 
          element={
            <ProtectedRoute>
              <AiStudyPage />
            </ProtectedRoute>
          } 
        />

        {/* ======================================================= */}
        {/* 🚫 ERROR HANDLING                                       */}
        {/* ======================================================= */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;