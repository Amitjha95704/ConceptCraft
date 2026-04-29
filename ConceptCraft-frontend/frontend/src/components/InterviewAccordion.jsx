// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

// const InterviewAccordion = ({ question, answer }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="border border-gray-200 rounded-lg mb-3 bg-white shadow-sm overflow-hidden">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
//       >
//         <div className="flex items-center gap-3">
//           <HelpCircle className="text-indigo-500" size={20} />
//           <span className="font-medium text-gray-800">{question}</span>
//         </div>
//         {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
//       </button>
      
//       {isOpen && (
//         <div className="p-4 bg-white border-t border-gray-100 text-gray-600 leading-relaxed">
//           <span className="font-bold text-green-600 block mb-1">Answer:</span>
//           {answer}
//         </div>
//       )}
//     </div>
//   );
// };

// export default InterviewAccordion;

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const InterviewAccordion = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-3 bg-white shadow-sm overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <HelpCircle className="text-indigo-500" size={20} />
          <span className="font-medium text-gray-800">{question}</span>
        </div>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      {isOpen && (
        <div className="p-4 bg-white border-t border-gray-100 text-gray-600 leading-relaxed">
          <span className="font-bold text-green-600 block mb-1">Answer:</span>
          {answer}
        </div>
      )}
    </div>
  );
};

export default InterviewAccordion;