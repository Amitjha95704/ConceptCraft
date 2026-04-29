

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const TopicViewer = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [topic, setTopic] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [generating, setGenerating] = useState(false);

//   // Note: Real app me ye dynamic hona chahiye, abhi hardcoded 1 hai
//   const currentDomainId = 1; 

//   const fetchTopicData = async () => {
//     try {
//       const response = await axios.get(`http://localhost:8080/api/topics/${id}`);
//       setTopic(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error("Error loading topic:", error);
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (id) fetchTopicData();
//   }, [id]);

//   const handleGenerateQuestions = async () => {
//     if (!topic?.title) return;
//     setGenerating(true);
//     try {
//       await axios.post(`http://localhost:8080/api/interview-questions/generate/${topic.title}`);
//       await fetchTopicData();
//       alert("Questions Generated Successfully! 🎉");
//     } catch (error) {
//       alert("Failed to generate questions.");
//     } finally {
//       setGenerating(false);
//     }
//   };

//   if (loading) return <div className="p-10 text-center">Loading...</div>;
//   if (!topic) return <div className="p-10 text-center text-red-500">Topic not found!</div>;

//   return (
//     <div className="container mx-auto p-6 max-w-5xl">
      
//       {/* 🟢 TOP ACTION BANNER */}
//       <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm mb-10">
//         <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
//           <div className="flex items-center gap-4">
//             <div className="bg-purple-100 p-3 rounded-full text-2xl">🚀</div>
//             <div>
//               <h3 className="font-bold text-gray-800 text-lg">Interview Ready?</h3>
//               <p className="text-gray-500 text-sm">Practice with company questions or give a live AI Mock Interview.</p>
//             </div>
//           </div>

//           <div className="flex gap-3">
//             {/* Button 1: Company Wise (Existing) */}
//             <button 
//               onClick={() => navigate(`/domain/${currentDomainId}/interview-prep`)}
//               className="px-5 py-2.5 bg-purple-50 text-purple-700 font-bold rounded-xl hover:bg-purple-100 transition border border-purple-200"
//             >
//               🏢 Company Wise
//             </button>

//             {/* ✅ Button 2: NEW AI MOCK INTERVIEW */}
//             <button 
//               onClick={() => navigate('/mock-interview', { state: { domain: topic.title } })}
//               className="px-5 py-2.5 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition shadow-md flex items-center gap-2"
//             >
//               🎤 Start AI Mock Interview
//             </button>
//           </div>

//         </div>
//       </div>

//       {/* TITLE & THEORY CONTENT */}
//       <div className="mb-10">
//         <h1 className="text-4xl font-extrabold text-gray-900">{topic.title}</h1>
//         <div className="mt-4 h-1 w-20 bg-blue-600 rounded"></div>
//       </div>

//       <div className="space-y-8 mb-16">
//         {topic.subTopics?.map((sub, index) => (
//           <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
//             <h2 className="text-xl font-bold mb-3 text-gray-800">Part {index + 1}: {sub.title}</h2>
//             <p className="text-gray-600 whitespace-pre-line">{sub.content}</p>
//           </div>
//         ))}
//       </div>

//       {/* AI GENERATED QUESTIONS SECTION */}
//       <div className="pt-10 border-t">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold">🤖 Practice Questions</h2>
//           {(!topic.interviewQuestions || topic.interviewQuestions.length === 0) && (
//             <button 
//               onClick={handleGenerateQuestions}
//               disabled={generating}
//               className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold"
//             >
//               {generating ? "Generating..." : "Generate with AI"}
//             </button>
//           )}
//         </div>
        
//         <div className="grid gap-4">
//           {topic.interviewQuestions?.map((q, idx) => (
//             <div key={idx} className="bg-white p-5 border rounded-lg shadow-sm">
//               <h3 className="font-bold text-gray-800">Q{idx+1}. {q.question}</h3>
//               <p className="text-gray-600 mt-2 text-sm bg-gray-50 p-3 rounded">{q.answer}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// };

// export default TopicViewer;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  ChevronRight, Play, CheckCircle, Clock, Award, 
  BookOpen, ArrowLeft, BarChart2 
} from 'lucide-react';

const TopicViewer = () => {
  const { id } = useParams(); // URL se Domain ID mili
  const navigate = useNavigate();
  
  const [topic, setTopic] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. MAIN DATA FETCHING
  useEffect(() => {
    const fetchData = async () => {
      // A. Check User Login
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        alert("Please login to view course content.");
        navigate('/');
        return;
      }

      try {
        // B. Fetch Domain Details (Roadmap Topics)
        // Backend endpoint: /api/domain-interview/get-by-id/{id}
        const domainRes = await axios.get(`http://localhost:8080/api/domain-interview/get-by-id/${id}`);
        const domainData = domainRes.data;
        setTopic(domainData);

        // C. Fetch Interview History (Only if domain name exists)
        if (domainData.domainName) {
          try {
            const historyRes = await axios.get(
              `http://localhost:8080/api/mock-interview/history/${user.id}/${domainData.domainName}`
            );
            setHistory(historyRes.data);
          } catch (err) {
            console.log("History fetch error (User might be new to this domain).");
          }
        }

      } catch (error) {
        console.error("Error loading topic data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-pulse text-purple-600 font-bold text-xl">Loading Content...</div>
    </div>
  );

  if (!topic) return <div className="p-10 text-center">Topic not found.</div>;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      
      {/* ======================= */}
      {/* 🟢 LEFT SIDEBAR (Roadmap) */}
      {/* ======================= */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-100">
          <button onClick={() => navigate('/dashboard')} className="flex items-center text-gray-400 hover:text-gray-800 text-sm mb-4 transition">
            <ArrowLeft size={16} className="mr-1"/> Back to Dashboard
          </button>
          <h2 className="text-2xl font-bold text-gray-800 leading-tight">{topic.domainName}</h2>
          <p className="text-xs text-gray-400 mt-2 uppercase font-bold tracking-wider">Learning Roadmap</p>
        </div>

        {/* Topics List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {topic.coveredTopics && topic.coveredTopics.length > 0 ? (
            topic.coveredTopics.map((subTopic, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-purple-50 hover:border-purple-200 hover:shadow-sm transition cursor-pointer group">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-purple-700">
                    {typeof subTopic === 'string' ? subTopic : subTopic.title}
                  </span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-purple-500"/>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-400 text-sm mt-10">No specific topics listed.</div>
          )}
        </div>
      </div>

      {/* ======================= */}
      {/* 🔵 RIGHT MAIN CONTENT   */}
      {/* ======================= */}
      <div className="flex-1 overflow-y-auto bg-gray-50/50">
        <div className="max-w-5xl mx-auto p-8 md:p-12">

          {/* 1. HERO SECTION */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Ready to Practice?</h1>
              <p className="text-gray-500">Test your knowledge of <b>{topic.domainName}</b> with AI-driven interviews.</p>
            </div>
            <button 
                onClick={() => navigate('/mock-interview', { state: { domain: topic.domainName } })}
                className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black transition shadow-lg hover:shadow-xl flex items-center gap-3 transform hover:-translate-y-1"
            >
                <Play size={20} fill="currentColor"/> Start Interview
            </button>
          </div>

          {/* 2. SAVED QUESTIONS (Legacy / Sample) */}
          <div className="mb-12">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                <BookOpen className="text-blue-500"/> Key Concepts & Questions
            </h3>
            
            {topic.questions && topic.questions.length > 0 ? (
               <div className="grid gap-4">
                  {topic.questions.map((q, idx) => (
                      <div key={idx} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition">
                          <p className="font-bold text-gray-800 text-lg mb-3">Q{idx+1}: {q.question}</p>
                          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-gray-700 leading-relaxed">
                              <span className="font-bold text-blue-700 block mb-1">Answer / Key Point:</span>
                              {q.answer || "Practice this concept in the interview mode."}
                          </div>
                      </div>
                  ))}
               </div>
            ) : (
                <div className="bg-white p-8 rounded-2xl border border-dashed text-center text-gray-400">
                    No static questions saved. Use the Interview Mode to generate dynamic questions.
                </div>
            )}
          </div>

          {/* 3. PERFORMANCE HISTORY SECTION */}
          <div className="border-t border-gray-200 pt-10">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                    <BarChart2 className="text-purple-500"/> My Performance History
                </h3>
                {history.length > 0 && (
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                        {history.length} Attempts
                    </span>
                )}
            </div>

            {history.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {history.map((item) => (
                        <div key={item.id} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition group">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="font-bold text-gray-800">{item.roundType} Round</h4>
                                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                                        <Clock size={12}/> 
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm ${item.totalScore >= 7 ? 'bg-green-100 text-green-700' : 'bg-orange-50 text-orange-600'}`}>
                                    {item.totalScore}
                                </div>
                            </div>
                            
                            <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
                                <div 
                                    className={`h-1.5 rounded-full ${item.totalScore >= 7 ? 'bg-green-500' : 'bg-orange-500'}`} 
                                    style={{ width: `${(item.totalScore / 10) * 100}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-400 text-right">Score out of 10</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-gray-50 p-10 rounded-2xl text-center border border-dashed border-gray-300">
                    <Award size={48} className="mx-auto text-gray-300 mb-4"/>
                    <p className="text-gray-500 font-medium">No interviews taken for <b>{topic.domainName}</b> yet.</p>
                    <button 
                        onClick={() => navigate('/mock-interview', { state: { domain: topic.domainName } })}
                        className="mt-4 text-purple-600 font-bold hover:text-purple-800 transition text-sm flex items-center justify-center gap-1"
                    >
                        Start your first round <ChevronRight size={14}/>
                    </button>
                </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default TopicViewer;