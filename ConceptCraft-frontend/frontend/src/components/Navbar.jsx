// // // // import React from 'react';
// // // // import { BookOpen } from 'lucide-react';
// // // // import { Link } from 'react-router-dom';

// // // // const Navbar = () => {
// // // //   return (
// // // //     <nav className="bg-indigo-600 text-white shadow-md sticky top-0 z-50">
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // //         <div className="flex items-center justify-between h-16">
// // // //           <Link to="/" className="flex items-center gap-2 font-bold text-xl">
// // // //             <BookOpen size={24} />
// // // //             ConceptCraft
// // // //           </Link>
// // // //           <div className="hidden md:block">
// // // //             <a href="#" className="hover:bg-indigo-500 px-3 py-2 rounded-md">Dashboard</a>
// // // //             <a href="#" className="hover:bg-indigo-500 px-3 py-2 rounded-md">Profile</a>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </nav>
// // // //   );
// // // // };

// // // // export default Navbar;

// // import React from 'react';
// // import { BookOpen } from 'lucide-react';
// // import { Link } from 'react-router-dom';

// // const Navbar = () => {
// //   return (
// //     <nav className="bg-indigo-600 text-white shadow-md sticky top-0 z-50 h-16">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
// //         <div className="flex items-center justify-between h-full">
// //           <Link to="/" className="flex items-center gap-2 font-bold text-xl">
// //             <BookOpen size={24} />
// //             ConceptCraft
// //           </Link>
// //           <div className="hidden md:flex gap-4">
// //             <Link to="/dashboard" className="hover:bg-indigo-500 px-3 py-2 rounded-md">Dashboard</Link>
// //           </div>
// //         </div>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;

// // // import React from 'react';
// // // import { BookOpen } from 'lucide-react';
// // // import { Link } from 'react-router-dom';

// // // const Navbar = () => {
// // //   return (
// // //     // 'fixed' keeps it at the top. 'h-20' makes it taller. 'z-50' keeps it above everything.
// // //     <nav className="bg-indigo-600 text-white shadow-lg fixed top-0 left-0 w-full z-50 h-20">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
// // //         <div className="flex items-center justify-between h-full">
          
// // //           {/* Logo Section */}
// // //           <Link to="/" className="flex items-center gap-3 font-bold text-2xl tracking-wide hover:text-indigo-100 transition">
// // //             <BookOpen size={32} /> {/* Icon size increased */}
// // //             ConceptCraft
// // //           </Link>

// // //           {/* Links Section */}
// // //           <div className="hidden md:flex gap-6">
// // //             <Link 
// // //               to="/dashboard" 
// // //               className="px-4 py-2 rounded-lg font-medium text-lg hover:bg-indigo-500 transition-colors"
// // //             >
// // //               Dashboard
// // //             </Link>
// // //           </div>

// // //         </div>
// // //       </div>
// // //     </nav>
// // //   );
// // // };

// // // export default Navbar;

// import { BookOpen } from 'lucide-react';
// import React from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav className="bg-indigo-600 text-white shadow-md sticky top-0 z-50 h-16 px-8 flex items-center justify-between z-50">
      
//       {/* Logo */}
//       <Link to="/" className="flex items-center gap-3 text-2xl font-bold text-white">
//       <BookOpen size={32} />
//         ConceptCraft
//       </Link>

//       {/* Menu Links - Dono Dashboard yahan dikhayenge */}
//       <div className="flex gap-6 items-center">
        
//         {/* Link 1: Old Dashboard */}
//         <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 font-medium">
//           My Profile
//         </Link>

//         {/* Link 2: New AI Dashboard (Highlighted) */}
//         <Link 
//           to="/ai-dashboard" 
//           className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-medium flex items-center gap-2"
//         >
//           <span>✨ AI Learning</span>
//         </Link>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, LayoutDashboard, Mic, Bot } from 'lucide-react';
import { BookOpen } from 'lucide-react';

const Navbar = ({ user }) => {
  const navigate = useNavigate();

  // Logout Logic
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user"); // Clear Data
      navigate("/login"); // Redirect to Login
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      
      {/* 1. LEFT: LOGO */}
      {/* <Link to="/dashboard" className="flex items-center gap-2 group">
        <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold group-hover:bg-indigo-700 transition">CC</div>
        <span className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-indigo-600 transition">
          ConceptCraft
        </span>
      </Link> */}

        <Link to="/" className="flex items-center gap-3 font-bold text-2xl tracking-wide hover:text-indigo-100 transition">
             <BookOpen size={32} /> {/* Icon size increased */}
             ConceptCraft
         </Link>
      

      {/* 2. CENTER: NAVIGATION LINKS (Kyunki Sidebar nahi hai) */}
      <div className="hidden md:flex items-center gap-8 bg-gray-50 px-6 py-2 rounded-full border border-gray-100">
        <Link 
          to="/dashboard" 
          className="text-gray-500 hover:text-indigo-600 font-medium transition flex items-center gap-2 text-sm"
        >
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        
        <Link 
          to="/mock-interview" 
          className="text-gray-500 hover:text-indigo-600 font-medium transition flex items-center gap-2 text-sm"
        >
          <Mic size={18} /> Interviews
        </Link>
        
        <Link 
          to="/ai-dashboard" 
          className="text-gray-500 hover:text-indigo-600 font-medium transition flex items-center gap-2 text-sm"
        >
          <Bot size={18} /> AI Assistant
        </Link>
      </div>

      {/* 3. RIGHT: USER PROFILE & LOGOUT */}
      <div className="flex items-center gap-4">
        
        {/* User Name Badge */}
        <div className="hidden md:flex items-center gap-2 text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
          <User size={16} className="text-indigo-600"/>
          <span className="text-sm font-bold text-gray-700 capitalize">
            {user ? user.name : "Guest"}
          </span>
        </div>
        
        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition font-bold text-sm"
          title="Logout"
        >
          <LogOut size={18} /> 
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>

    </nav>
  );
};

export default Navbar;