// import React from 'react';
// import { Link } from 'react-router-dom';
// import { BookOpen, ArrowRight, Code, Database, Layout } from 'lucide-react';

// const HomePage = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      
//       {/* Hero Section */}
//       <div className="text-center max-w-2xl mb-12">
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//           Master <span className="text-indigo-600">Full Stack</span> Development
//         </h1>
//         <p className="text-lg text-gray-600 mb-8">
//           Structured learning with practical implementation and interview preparation. 
//           Stop memorizing, start understanding.
//         </p>
//       </div>

//       {/* Course Cards Container */}
//       <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
        
//         {/* Card 1: Java Full Stack */}
//         <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer relative overflow-hidden group">
//           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
//             <Code size={100} className="text-indigo-600" />
//           </div>
          
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Java Full Stack</h2>
//           <p className="text-gray-500 mb-6">
//             Core Java, Spring Boot, Hibernate, React & MySQL. 
//             Includes system design & interview Q&A.
//           </p>
          
//           <div className="flex gap-2 mb-6">
//             <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">Spring Boot</span>
//             <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">Java</span>
//             <span className="bg-cyan-100 text-cyan-700 px-2 py-1 rounded text-xs font-semibold">React</span>
//           </div>

//           <Link 
//             to="/dashboard" 
//             className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
//           >
//             Start Learning <ArrowRight size={18} />
//           </Link>
//         </div>

//         {/* Card 2: Coming Soon (Example) */}
//         <div className="bg-gray-100 p-6 rounded-2xl border border-gray-200 opacity-75">
//           <h2 className="text-2xl font-bold text-gray-500 mb-2">MERN Stack</h2>
//           <p className="text-gray-400 mb-6">
//             MongoDB, Express, React, Node.js. 
//             (Content under development)
//           </p>
//           <button disabled className="bg-gray-300 text-gray-500 px-5 py-2.5 rounded-lg font-medium cursor-not-allowed">
//             Coming Soon
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default HomePage;

import React from 'react';
import { Link } from 'react-router-dom';
import { Code, ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        Master <span className="text-indigo-600">Full Stack</span> Development
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl">
        Structured learning with backend integration, interview preparation, and AI assistance.
      </p>
      
      <Link 
        to="/dashboard" 
        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-full hover:bg-indigo-700 transition-colors font-bold text-lg shadow-lg"
      >
        Go to Dashboard <ArrowRight size={20} />
      </Link>
    </div>
  );
};

export default HomePage;