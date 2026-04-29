// // import React from 'react';
// // import { ChevronRight, Folder, FileText } from 'lucide-react';

// // const Sidebar = ({ course, onSelectTopic, selectedTopicId }) => {
// //   return (
// //     <div className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
// //       <div className="p-4 border-b">
// //         <h2 className="font-bold text-gray-800">{course.title}</h2>
// //       </div>
      
// //       <div className="p-2">
// //         {course.modules.map((module) => (
// //           <div key={module.id} className="mb-4">
// //             <div className="flex items-center gap-2 text-gray-500 text-sm font-semibold uppercase tracking-wider mb-2 px-2">
// //               <Folder size={14} />
// //               {module.title}
// //             </div>
            
// //             <ul className="space-y-1">
// //               {module.topics.map((topic) => (
// //                 <li key={topic.id}>
// //                   <button
// //                     onClick={() => onSelectTopic(topic.id)}
// //                     className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 text-sm transition-colors
// //                       ${selectedTopicId === topic.id 
// //                         ? 'bg-indigo-50 text-indigo-700 font-medium' 
// //                         : 'text-gray-600 hover:bg-gray-50'}`}
// //                   >
// //                     <FileText size={16} />
// //                     {topic.title}
// //                     {selectedTopicId === topic.id && <ChevronRight size={14} className="ml-auto" />}
// //                   </button>
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Sidebar;

// import React, { useEffect, useState } from 'react';
// import { Folder, FileText, ChevronRight } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { getPathById } from '../services/api';

// const Sidebar = () => {
//   const [modules, setModules] = useState([]);
//   const navigate = useNavigate();
//   const { id } = useParams(); // URL se current Topic ID lene ke liye

//   useEffect(() => {
//     // Hum "Java Path" (ID 1) ka structure fetch kar rahe hain menu ke liye
//     getPathById(1).then((data) => {
//       if (data && data.modules) {
//         setModules(data.modules);
//       }
//     });
//   }, []);

//   return (
//     <div className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
//       <div className="p-4 border-b bg-gray-50">
//         <h2 className="font-bold text-gray-800">Java Backend Path</h2>
//       </div>
      
//       <div className="p-2">
//         {modules.map((module) => (
//           <div key={module.id} className="mb-4">
//             <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-wider mb-2 px-2 mt-2">
//               <Folder size={14} />
//               {module.title}
//             </div>
            
//             <ul className="space-y-1">
//               {module.topics.map((topic) => (
//                 <li key={topic.id}>
//                   <button
//                     onClick={() => navigate(`/topic/${topic.id}`)}
//                     className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 text-sm transition-colors
//                       ${parseInt(id) === topic.id 
//                         ? 'bg-indigo-50 text-indigo-700 font-medium border-l-4 border-indigo-600' 
//                         : 'text-gray-600 hover:bg-gray-50'}`}
//                   >
//                     <FileText size={16} />
//                     {topic.title}
//                     {parseInt(id) === topic.id && <ChevronRight size={14} className="ml-auto" />}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Sidebar = ({ modules = [] }) => { 
  const navigate = useNavigate();
  // Agar URL me ID hai to lo, nahi to default 1 maan lete hain testing ke liye
  const { id } = useParams(); 
  const currentDomainId = id || 1; 

  return (
    <div className="w-64 bg-white h-full border-r flex flex-col shadow-lg z-10">
      
      {/* 1. HEADER */}
      <div className="p-5 border-b bg-gray-50">
        <h2 className="font-extrabold text-gray-800 text-lg tracking-wide">
          📚 Course Content
        </h2>
      </div>

      {/* 2. TOPICS LIST (Scrollable Area) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        
        {/* Agar modules hain to dikhao, nahi to message dikhao */}
        {modules && modules.length > 0 ? (
          modules.map((module, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition cursor-pointer">
               <p className="font-medium text-gray-700 text-sm">{module.title || `Topic ${index + 1}`}</p>
            </div>
          ))
        ) : (
          <div className="text-gray-400 text-xs italic text-center py-4">
            (Loading Topics or No Data passed to Sidebar)
          </div>
        )}

      </div>

      {/* 3. FOOTER AREA - YE BUTTON AB HAR HAAL MEIN DIKHEGA 🟢 */}
      <div className="p-4 border-t bg-purple-50">
        <div 
          onClick={() => {
            console.log("Interview Button Clicked!"); // Console check karne ke liye
            navigate(`/domain/${currentDomainId}/interview-prep`);
          }}
          className="w-full flex items-center gap-3 p-3 bg-white border-2 border-purple-200 rounded-xl cursor-pointer hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300 shadow-sm group"
        >
          <div className="bg-purple-100 p-2 rounded-lg text-purple-600 group-hover:bg-white group-hover:text-purple-600 transition">
            💼
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-800 group-hover:text-white">
              Interview Prep
            </h3>
            <p className="text-[10px] text-gray-500 font-medium group-hover:text-purple-100">
              Google, Amazon, TCS
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;