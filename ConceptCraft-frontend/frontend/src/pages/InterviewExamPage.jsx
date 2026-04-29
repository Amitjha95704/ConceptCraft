

// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { CheckCircle, XCircle, ChevronRight, AlertCircle, Home } from 'lucide-react';

// const InterviewExamPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   // Data from Hub Page
//   const { questions, type, domain } = location.state || { questions: [], type: 'THEORY' };

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [userAnswer, setUserAnswer] = useState("");
//   const [feedbackData, setFeedbackData] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Fallback for empty questions
//   if (!questions || questions.length === 0) {
//     return (
//       <div className="h-screen flex flex-col items-center justify-center text-center p-6">
//         <h2 className="text-2xl font-bold text-red-500">No Questions Loaded</h2>
//         <button onClick={() => navigate('/dashboard')} className="mt-4 bg-gray-800 text-white px-6 py-2 rounded-lg">Go Home</button>
//       </div>
//     );
//   }

//   const currentQuestion = questions[currentIndex];

//   // --- SUBMIT LOGIC ---
//   const handleSubmit = async () => {
//     if (!userAnswer) return alert("Please provide an answer!");
    
//     setLoading(true);
//     try {
//       // SCENARIO 1: APTITUDE (Local Check)
//       if (type === 'APTITUDE') {
//         const isCorrect = userAnswer === currentQuestion.correctAnswer;
//         setFeedbackData({
//           score: isCorrect ? 10 : 0,
//           feedback: isCorrect ? "Excellent! Correct Option." : "Incorrect selection.",
//           idealAnswer: `Correct Answer: ${currentQuestion.correctAnswer}`
//         });
//       } 
//       // SCENARIO 2: THEORY / DSA (AI Check)
//       else {
//         // Backend API call to Analyze Answer
//         const response = await axios.post("http://localhost:8080/api/mock-interview/submit-answer", {
//           question: currentQuestion.question || currentQuestion,
//           userAnswer: userAnswer,
//           type: type
//         });
        
//         // Ensure response is Object, parse if string
//         const result = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
//         setFeedbackData(result);
//       }
//     } catch (error) {
//       console.error("AI Analysis Error:", error);
//       alert("Failed to analyze answer.");
//     }
//     setLoading(false);
//   };

//   // --- NEXT QUESTION LOGIC ---
//   const handleNext = () => {
//     setFeedbackData(null);
//     setUserAnswer("");
    
//     if (currentIndex < questions.length - 1) {
//       setCurrentIndex(currentIndex + 1);
//     } else {
//       alert("Interview Completed! Good job. 🚀");
//       navigate('/dashboard');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8">
      
//       {/* HEADER */}
//       <div className="w-full max-w-6xl flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
//         <div>
//           <h1 className="text-xl md:text-2xl font-bold text-gray-800">{domain} Interview</h1>
//           <span className="text-xs bg-gray-900 text-white px-2 py-1 rounded uppercase tracking-wider">
//             {type} ROUND
//           </span>
//         </div>
//         <div className="text-gray-500 font-bold">
//           Q {currentIndex + 1} / {questions.length}
//         </div>
//       </div>

//       <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
        
//         {/* LEFT: QUESTION PANEL */}
//         <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 h-fit">
//           <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest">Question</h3>
          
//           <div className="text-xl font-medium text-gray-900 leading-relaxed mb-8">
//             {/* Handle scenarios where question might be an object or string */}
//             {typeof currentQuestion === 'object' ? currentQuestion.question : currentQuestion}
            
//             {/* If DSA, show constraints/format if available */}
//             {type === 'DSA' && (
//               <div className="mt-4 p-4 bg-gray-50 text-sm font-mono text-gray-600 rounded-lg whitespace-pre-wrap">
//                 {/* Note: In real app, render HTML if needed */}
//                 <p>Constraints: Time Limit 1s, Memory 256MB</p>
//               </div>
//             )}
//           </div>

//           {/* APTITUDE OPTIONS */}
//           {type === 'APTITUDE' && currentQuestion.options && (
//             <div className="space-y-3">
//               {currentQuestion.options.map((opt, idx) => (
//                 <button 
//                   key={idx}
//                   onClick={() => !feedbackData && setUserAnswer(opt)}
//                   disabled={feedbackData !== null}
//                   className={`w-full text-left p-4 rounded-xl border transition-all ${
//                     userAnswer === opt 
//                       ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-[1.02]" 
//                       : "bg-white text-gray-700 hover:bg-gray-50 border-gray-200"
//                   }`}
//                 >
//                   <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* RIGHT: ANSWER & FEEDBACK PANEL */}
//         <div className="flex flex-col gap-6">
          
//           {/* TEXT INPUT (Theory/DSA) */}
//           {type !== 'APTITUDE' && (
//             <div className="bg-white p-1 rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
//                <div className="bg-gray-100 px-4 py-2 border-b text-xs font-bold text-gray-500 uppercase">Your Answer / Code</div>
//                <textarea 
//                 rows={10}
//                 className="w-full p-6 outline-none resize-none font-mono text-sm text-gray-800"
//                 placeholder={type === 'DSA' ? "// Write your code logic here..." : "Explain your answer clearly..."}
//                 value={userAnswer}
//                 onChange={(e) => setUserAnswer(e.target.value)}
//                 disabled={feedbackData !== null}
//               />
//             </div>
//           )}

//           {/* SUBMIT BUTTON */}
//           {!feedbackData ? (
//             <button 
//               onClick={handleSubmit}
//               disabled={loading || !userAnswer}
//               className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
//                 loading ? "bg-gray-400" : "bg-gray-900 hover:bg-black hover:scale-[1.02]"
//               }`}
//             >
//               {loading ? "AI is Analyzing..." : "Submit Answer"}
//             </button>
//           ) : (
//             // FEEDBACK RESULT CARD
//             <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-purple-100 animate-in fade-in slide-in-from-bottom-4">
              
//               <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
//                 <h3 className="text-xl font-bold text-gray-800">AI Feedback</h3>
//                 <span className={`px-4 py-1.5 rounded-full text-white font-bold text-sm ${
//                   feedbackData.score >= 7 ? "bg-green-500" : feedbackData.score >= 4 ? "bg-yellow-500" : "bg-red-500"
//                 }`}>
//                   Score: {feedbackData.score}/10
//                 </span>
//               </div>

//               <div className="space-y-5">
//                 <div>
//                   <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Analysis</h4>
//                   <p className="text-gray-700">{feedbackData.feedback}</p>
//                 </div>
                
//                 <div className="bg-green-50 p-4 rounded-xl border border-green-100">
//                   <h4 className="text-xs font-bold text-green-700 uppercase mb-2">Ideal Solution</h4>
//                   <p className="text-green-800 text-sm leading-relaxed">{feedbackData.idealAnswer}</p>
//                 </div>
//               </div>

//               <button 
//                 onClick={handleNext}
//                 className="w-full mt-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
//               >
//                 Next Question <ChevronRight size={20}/>
//               </button>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default InterviewExamPage;

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, AlertCircle, Save, ArrowRight, Home } from 'lucide-react';

const InterviewExamPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Data jo Hub page se aaya hai
  const { questions, type, domain } = location.state || { questions: [], type: 'THEORY', domain: 'General' };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedbackData, setFeedbackData] = useState(null); // AI ka response yahan aayega
  const [loading, setLoading] = useState(false);
  
  // 🟢 HISTORY STATE: Pura session record karne ke liye
  const [attemptHistory, setAttemptHistory] = useState([]); 

  // Agar questions nahi aaye to error na fate
  if (!questions || questions.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold text-gray-700">No Questions Found</h2>
        <button onClick={() => navigate('/mock-interview')} className="mt-4 text-blue-600 underline">Go Back</button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  // 1. ANSWER SUBMIT KARNA
  const handleSubmit = async () => {
    if (!userAnswer) return alert("Please provide an answer!");
    setLoading(true);
    
    try {
      let result = {};
      
      // A. APTITUDE ROUND (Local Check for speed)
      if (type === 'APTITUDE') {
        const isCorrect = userAnswer === currentQuestion.correctAnswer;
        result = {
          score: isCorrect ? 10 : 0,
          feedback: isCorrect ? "Correct Answer! ✅" : "Incorrect Answer. ❌",
          idealAnswer: `Correct Option: ${currentQuestion.correctAnswer}`
        };
      } 
      // B. DSA / THEORY (Backend AI Check)
      else {
        const qText = typeof currentQuestion === 'object' ? currentQuestion.question : currentQuestion;
        
        const response = await axios.post("http://localhost:8080/api/mock-interview/submit-answer", {
          question: qText,
          userAnswer: userAnswer,
          type: type
        });
        
        // Kabhi kabhi AI string bhejta hai, kabhi JSON object
        result = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
      }

      setFeedbackData(result);

      // C. SAVE TO LOCAL HISTORY
      setAttemptHistory(prev => [...prev, {
        question: typeof currentQuestion === 'object' ? currentQuestion.question : currentQuestion,
        userAnswer: userAnswer,
        aiFeedback: result.feedback,
        score: result.score || 0,
        idealAnswer: result.idealAnswer
      }]);

    } catch (error) {
      console.error(error);
      alert("Error analyzing answer.");
    }
    setLoading(false);
  };

  // 2. NEXT QUESTION / FINISH
  const handleNext = async () => {
    // Reset States
    setFeedbackData(null);
    setUserAnswer("");
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Last Question tha, ab save karo
      await saveToDatabase();
    }
  };

  // // 3. SAVE RESULT TO DATABASE
  // const saveToDatabase = async () => {
  //   try {
  //     // Total Score Calculate karo
  //     const totalScore = attemptHistory.reduce((acc, curr) => acc + (curr.score || 0), 0);
      
  //     const payload = {
  //       domainName: domain,
  //       roundType: type,
  //       totalScore: totalScore,
  //       jsonContent: JSON.stringify(attemptHistory) // Pura array JSON string bana ke bhejo
  //     };

  //     await axios.post("http://localhost:8080/api/mock-interview/save-result", payload);
      
  //     alert(`Interview Finished! Your Score: ${totalScore}`);
  //     navigate('/mock-interview', { state: { domain: domain } }); // Wapas Hub par bhejo

  //   } catch (error) {
  //     console.error("Save Error:", error);
  //     alert("Could not save result, but interview is done.");
  //     navigate('/mock-interview');
  //   }
  // };

  const saveToDatabase = async () => {
    try {
      // 🟢 GET USER FROM LOCAL STORAGE
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        alert("You are not logged in. Result will not be saved to your account.");
        navigate('/');
        return;
      }

      const totalScore = attemptHistory.reduce((acc, curr) => acc + (curr.score || 0), 0);
      
      const payload = {
        domainName: domain,
        roundType: type,
        totalScore: totalScore,
        jsonContent: JSON.stringify(attemptHistory),
        userId: user.id // 👈 IMPORTANT: User ID bhej rahe hain
      };

      await axios.post("http://localhost:8080/api/mock-interview/save-result", payload);
      
      alert(`Interview Completed! Score: ${totalScore}`);
      navigate('/mock-interview', { state: { domain: domain } });

    } catch (error) {
      console.error("Save Error:", error);
      alert("Save failed.");
      navigate('/mock-interview');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8">
      
      {/* HEADER */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-800">{domain} <span className="text-purple-600">Interview</span></h1>
          <p className="text-xs text-gray-500 font-bold uppercase">{type} Round</p>
        </div>
        <div className="bg-gray-100 px-4 py-2 rounded-lg font-bold text-gray-600">
          Q {currentIndex + 1} / {questions.length}
        </div>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT: QUESTION CARD */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 h-fit">
          <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Current Question</h3>
          
          <div className="text-lg font-medium text-gray-900 mb-8 leading-relaxed">
            {/* HTML Content (DSA) handle karne ke liye */}
            <div dangerouslySetInnerHTML={{ __html: typeof currentQuestion === 'object' ? currentQuestion.question : currentQuestion }} />
          </div>

          {/* APTITUDE OPTIONS */}
          {type === 'APTITUDE' && currentQuestion.options && (
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => (
                <button 
                  key={idx} 
                  onClick={() => !feedbackData && setUserAnswer(opt)} 
                  disabled={feedbackData !== null}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    userAnswer === opt 
                      ? "bg-purple-600 text-white border-purple-600 shadow-md" 
                      : "bg-white hover:bg-gray-50 border-gray-200"
                  }`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: ANSWER & FEEDBACK AREA */}
        <div className="flex flex-col gap-6">
          
          {/* Answer Input (Not for Aptitude) */}
          {type !== 'APTITUDE' && (
            <div className="bg-white p-2 rounded-2xl border shadow-sm">
              <textarea 
                rows={10} 
                className="w-full p-4 rounded-xl outline-none resize-none text-gray-700" 
                placeholder="Type your code or explanation here..."
                value={userAnswer} 
                onChange={(e) => setUserAnswer(e.target.value)} 
                disabled={feedbackData !== null}
              />
            </div>
          )}

          {/* Buttons & Feedback */}
          {!feedbackData ? (
            <button 
              onClick={handleSubmit} 
              disabled={loading || !userAnswer} 
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition disabled:bg-gray-400 flex justify-center items-center gap-2"
            >
              {loading ? "Analyzing with AI..." : "Submit Answer"} {!loading && <ArrowRight size={18}/>}
            </button>
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-purple-100 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  {feedbackData.score > 5 ? <CheckCircle className="text-green-500"/> : <AlertCircle className="text-orange-500"/>}
                  AI Feedback
                </h3>
                <span className={`px-3 py-1 rounded-full font-bold text-sm ${feedbackData.score > 6 ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                  Score: {feedbackData.score}/10
                </span>
              </div>
              
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{feedbackData.feedback}</p>
              
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-4 text-xs">
                <span className="font-bold text-gray-500 uppercase">Ideal Answer:</span>
                <p className="text-gray-800 mt-1">{feedbackData.idealAnswer}</p>
              </div>

              <button 
                onClick={handleNext} 
                className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-200"
              >
                {currentIndex < questions.length - 1 ? "Next Question" : "Finish & Save Result"}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default InterviewExamPage;