

// // // // // // // import React, { useState } from 'react';
// // // // // // // import { useLocation, Link } from 'react-router-dom';
// // // // // // // import axios from 'axios';
// // // // // // // import ReactMarkdown from 'react-markdown';
// // // // // // // import 'highlight.js/styles/github-dark.css'; 
// // // // // // // import { 
// // // // // // //     FileText, ChevronRight, ChevronDown, Code, 
// // // // // // //     Lightbulb, ArrowLeft, Layers, HelpCircle, BookOpen 
// // // // // // // } from 'lucide-react';

// // // // // // // const API_URL = "http://localhost:8080/api/ai-learning";

// // // // // // // const AiStudyPage = () => {
// // // // // // //   const location = useLocation();
// // // // // // //   const { roadmap } = location.state || {}; 

// // // // // // //   const [expandedTopicId, setExpandedTopicId] = useState(null);
// // // // // // //   const [subTopics, setSubTopics] = useState([]);
// // // // // // //   const [content, setContent] = useState(null);
// // // // // // //   const [loadingSub, setLoadingSub] = useState(false);
// // // // // // //   const [loadingContent, setLoadingContent] = useState(false);

// // // // // // //   const handleTopicExpand = async (topicId) => {
// // // // // // //     if (expandedTopicId === topicId) {
// // // // // // //         setExpandedTopicId(null); 
// // // // // // //         return;
// // // // // // //     }
    
// // // // // // //     setExpandedTopicId(topicId);
// // // // // // //     setLoadingSub(true);
// // // // // // //     setSubTopics([]); 

// // // // // // //     try {
// // // // // // //         const res = await axios.get(`${API_URL}/topic/${topicId}/expand`);
// // // // // // //         setSubTopics(res.data);
// // // // // // //     } catch (err) { 
// // // // // // //         console.error("Error fetching subtopics:", err); 
// // // // // // //     }
// // // // // // //     setLoadingSub(false);
// // // // // // //   };

// // // // // // //   const handleSubTopicClick = async (subTopicId) => {
// // // // // // //     setLoadingContent(true);
// // // // // // //     setContent(null);
// // // // // // //     try {
// // // // // // //         const res = await axios.get(`${API_URL}/subtopic/${subTopicId}/content`);
        
// // // // // // //         let parsedData;
// // // // // // //         try {
// // // // // // //             parsedData = JSON.parse(res.data.contentJson);
// // // // // // //         } catch (e) {
// // // // // // //             parsedData = { definition: res.data.contentJson, title: res.data.title };
// // // // // // //         }
// // // // // // //         setContent({ ...parsedData, title: res.data.title });
// // // // // // //     } catch (err) { 
// // // // // // //         console.error("Error fetching content:", err); 
// // // // // // //     }
// // // // // // //     setLoadingContent(false);
// // // // // // //   };

// // // // // // //   if (!roadmap) return <div className="p-10 text-center">No Roadmap Data Found. Go back to Dashboard.</div>;

// // // // // // //   return (
// // // // // // //     <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-gray-50">
      
// // // // // // //       {/* SIDEBAR */}
// // // // // // //       <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto h-full p-4 custom-scrollbar">
// // // // // // //         <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 mb-4 text-sm hover:text-indigo-600 transition">
// // // // // // //             <ArrowLeft size={16}/> Back to Dashboard
// // // // // // //         </Link>
        
// // // // // // //         {roadmap.modules.map((module) => (
// // // // // // //           <div key={module.id} className="mb-6">
// // // // // // //             <h3 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-2">{module.title}</h3>
// // // // // // //             <ul className="space-y-1">
// // // // // // //               {module.topics.map((topic) => (
// // // // // // //                 <li key={topic.id}>
// // // // // // //                   <button
// // // // // // //                     onClick={() => handleTopicExpand(topic.id)}
// // // // // // //                     className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition
// // // // // // //                       ${expandedTopicId === topic.id ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
// // // // // // //                   >
// // // // // // //                     {topic.title}
// // // // // // //                     {expandedTopicId === topic.id ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
// // // // // // //                   </button>

// // // // // // //                   {expandedTopicId === topic.id && (
// // // // // // //                     <div className="ml-4 mt-1 border-l-2 border-indigo-100 pl-2 space-y-1">
// // // // // // //                         {loadingSub ? (
// // // // // // //                             <span className="text-xs text-gray-400 px-2">Loading concepts...</span>
// // // // // // //                         ) : subTopics.length > 0 ? (
// // // // // // //                             subTopics.map((sub) => (
// // // // // // //                                 <button
// // // // // // //                                     key={sub.id}
// // // // // // //                                     onClick={() => handleSubTopicClick(sub.id)}
// // // // // // //                                     className="w-full text-left px-2 py-1.5 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded flex items-center gap-2 transition"
// // // // // // //                                 >
// // // // // // //                                     <Layers size={12}/> {sub.title}
// // // // // // //                                 </button>
// // // // // // //                             ))
// // // // // // //                         ) : (
// // // // // // //                            <span className="text-xs text-gray-400 px-2">No sub-topics found.</span>
// // // // // // //                         )}
// // // // // // //                     </div>
// // // // // // //                   )}
// // // // // // //                 </li>
// // // // // // //               ))}
// // // // // // //             </ul>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </aside>

// // // // // // //       {/* CONTENT AREA */}
// // // // // // //       <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
// // // // // // //         {loadingContent ? (
// // // // // // //             <div className="h-full flex flex-col items-center justify-center text-gray-500 animate-pulse">
// // // // // // //                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4"></div>
// // // // // // //                 <p>AI is generating detailed notes...</p>
// // // // // // //             </div>
// // // // // // //         ) : content ? (
// // // // // // //             <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-10">
                
// // // // // // //                 {/* 1. Header & Definition */}
// // // // // // //                 <div>
// // // // // // //                     <h1 className="text-4xl font-bold text-gray-900 mb-4">{content.title}</h1>
// // // // // // //                     <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
// // // // // // //                         <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase text-sm mb-3">
// // // // // // //                             <BookOpen size={18} /> What is it?
// // // // // // //                         </div>
// // // // // // //                         <div className="text-gray-700 leading-relaxed text-lg">
// // // // // // //                             <ReactMarkdown>{content.definition}</ReactMarkdown>
// // // // // // //                         </div>
// // // // // // //                     </section>
// // // // // // //                 </div>

// // // // // // //                 {/* 2. Why is it used? */}
// // // // // // //                 {content.whyUsed && (
// // // // // // //                     <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
// // // // // // //                         <div className="flex items-center gap-2 text-blue-700 font-bold uppercase text-sm mb-3">
// // // // // // //                             <Lightbulb size={18} /> Why do we use it?
// // // // // // //                         </div>
// // // // // // //                         <div className="text-blue-900 leading-relaxed">
// // // // // // //                             <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
// // // // // // //                         </div>
// // // // // // //                     </section>
// // // // // // //                 )}

// // // // // // //                 {/* 3. Explanation & Example */}
// // // // // // //                 {content.explanation && (
// // // // // // //                     <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
// // // // // // //                          <div className="flex items-center gap-2 text-green-600 font-bold uppercase text-sm mb-3">
// // // // // // //                             <FileText size={18} /> Explanation & Real Life Analogy
// // // // // // //                         </div>
// // // // // // //                         <div className="text-gray-700 leading-relaxed">
// // // // // // //                             <ReactMarkdown>{content.explanation}</ReactMarkdown>
// // // // // // //                             {content.realLifeExample && (
// // // // // // //                                 <div className="mt-4 p-4 bg-green-50 rounded-lg text-green-800 border border-green-100 italic">
// // // // // // //                                     " {content.realLifeExample} "
// // // // // // //                                 </div>
// // // // // // //                             )}
// // // // // // //                         </div>
// // // // // // //                     </section>
// // // // // // //                 )}

// // // // // // //                 {/* 4. Code Example (FIXED: Wrapper div added) */}
// // // // // // //                 {content.codeExample && (
// // // // // // //                     <section className="bg-gray-900 text-gray-100 p-6 rounded-xl shadow-lg overflow-hidden">
// // // // // // //                         <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-sm mb-4 border-b border-gray-700 pb-2">
// // // // // // //                             <Code size={18} /> Java Code Example
// // // // // // //                         </div>
// // // // // // //                         <div className="prose-invert">
// // // // // // //                             <ReactMarkdown>
// // // // // // //                                 {`\`\`\`java\n${content.codeExample}\n\`\`\``}
// // // // // // //                             </ReactMarkdown>
// // // // // // //                         </div>
// // // // // // //                     </section>
// // // // // // //                 )}

// // // // // // //                 {/* 5. Interview Questions */}
// // // // // // //                 {content.interviewQuestions && content.interviewQuestions.length > 0 && (
// // // // // // //                     <section>
// // // // // // //                         <div className="flex items-center gap-2 text-gray-800 font-bold uppercase text-xl mb-6">
// // // // // // //                             <HelpCircle size={24} className="text-orange-500" /> Interview Questions
// // // // // // //                         </div>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {content.interviewQuestions.map((q, i) => (
// // // // // // //                                 <details key={i} className="bg-white border border-gray-200 rounded-lg group transition-all duration-200 open:shadow-md">
// // // // // // //                                     <summary className="p-5 font-semibold text-gray-800 cursor-pointer hover:bg-gray-50 flex justify-between items-center list-none select-none">
// // // // // // //                                         <span className="flex items-center gap-3">
// // // // // // //                                             <span className="bg-orange-100 text-orange-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">Q{i+1}</span>
// // // // // // //                                             {q.question}
// // // // // // //                                         </span>
// // // // // // //                                         <ChevronDown className="transform group-open:rotate-180 transition-transform text-gray-400" size={20} />
// // // // // // //                                     </summary>
// // // // // // //                                     <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn bg-gray-50/30">
// // // // // // //                                         <span className="font-bold text-green-600 block mb-2">Answer:</span>
// // // // // // //                                         <ReactMarkdown>{q.answer}</ReactMarkdown>
// // // // // // //                                     </div>
// // // // // // //                                 </details>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </section>
// // // // // // //                 )}
// // // // // // //             </div>
// // // // // // //         ) : (
// // // // // // //             <div className="h-full flex flex-col items-center justify-center text-gray-400">
// // // // // // //                 <p>Select a sub-topic from the sidebar to start learning.</p>
// // // // // // //             </div>
// // // // // // //         )}
// // // // // // //       </main>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AiStudyPage;

// // // // // // import React, { useState } from 'react';
// // // // // // import { useLocation, Link } from 'react-router-dom';
// // // // // // import axios from 'axios';
// // // // // // import ReactMarkdown from 'react-markdown';
// // // // // // import 'highlight.js/styles/github-dark.css'; 
// // // // // // import { 
// // // // // //     FileText, ChevronRight, ChevronDown, Code, 
// // // // // //     Lightbulb, ArrowLeft, Layers, HelpCircle, BookOpen, AlertCircle, RefreshCw 
// // // // // // } from 'lucide-react';

// // // // // // const API_URL = "http://localhost:8080/api/ai-learning";

// // // // // // const AiStudyPage = () => {
// // // // // //   const location = useLocation();
// // // // // //   const { roadmap } = location.state || {}; 

// // // // // //   const [expandedTopicId, setExpandedTopicId] = useState(null);
// // // // // //   const [subTopics, setSubTopics] = useState([]);
// // // // // //   const [content, setContent] = useState(null);
// // // // // //   const [loadingSub, setLoadingSub] = useState(false);
// // // // // //   const [loadingContent, setLoadingContent] = useState(false);

// // // // // //   // 1. DELETE & RETRY FUNCTION (Fixes Error State)
// // // // // //   const handleRetry = async (subTopicId) => {
// // // // // //     if (!window.confirm("This will delete the saved error message and try asking AI again. Proceed?")) return;
    
// // // // // //     setLoadingContent(true);
// // // // // //     try {
// // // // // //         // Call the DELETE endpoint to clear bad data from DB
// // // // // //         await axios.delete(`${API_URL}/subtopic/${subTopicId}/clear`);
        
// // // // // //         // Immediately try fetching content again (Triggers fresh AI call)
// // // // // //         await handleSubTopicClick(subTopicId);
// // // // // //     } catch (err) {
// // // // // //         console.error("Retry failed:", err);
// // // // // //         setLoadingContent(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // 2. EXPAND TOPIC (Sidebar Logic)
// // // // // //   const handleTopicExpand = async (topicId) => {
// // // // // //     if (expandedTopicId === topicId) {
// // // // // //         setExpandedTopicId(null); 
// // // // // //         return;
// // // // // //     }
    
// // // // // //     setExpandedTopicId(topicId);
// // // // // //     setLoadingSub(true);
// // // // // //     setSubTopics([]); 

// // // // // //     try {
// // // // // //         const res = await axios.get(`${API_URL}/topic/${topicId}/expand`);
// // // // // //         setSubTopics(res.data);
// // // // // //     } catch (err) { 
// // // // // //         console.error("Error fetching subtopics:", err); 
// // // // // //     }
// // // // // //     setLoadingSub(false);
// // // // // //   };

// // // // // //   // 3. GET CONTENT (Main Logic with Error Detection)
// // // // // //   const handleSubTopicClick = async (subTopicId) => {
// // // // // //     setLoadingContent(true);
// // // // // //     setContent(null);
// // // // // //     try {
// // // // // //         const res = await axios.get(`${API_URL}/subtopic/${subTopicId}/content`);
        
// // // // // //         let parsedData;
// // // // // //         let isErrorState = false;

// // // // // //         // Check if the response contains error keywords (Quota / Overload)
// // // // // //         if (res.data.contentJson && (
// // // // // //             res.data.contentJson.includes('"error"') || 
// // // // // //             res.data.contentJson.includes("429") || 
// // // // // //             res.data.contentJson.includes("Quota") ||
// // // // // //             res.data.contentJson.includes("Service Unavailable")
// // // // // //         )) {
// // // // // //             isErrorState = true;
// // // // // //             parsedData = { 
// // // // // //                 title: res.data.title, 
// // // // // //                 isError: true, 
// // // // // //                 rawError: res.data.contentJson 
// // // // // //             };
// // // // // //         } else {
// // // // // //             // Try parsing valid JSON
// // // // // //             try {
// // // // // //                 parsedData = JSON.parse(res.data.contentJson);
// // // // // //             } catch (e) {
// // // // // //                 // Fallback for plain text responses
// // // // // //                 parsedData = { definition: res.data.contentJson, title: res.data.title };
// // // // // //             }
// // // // // //         }

// // // // // //         // Save to state (Include ID for retry button)
// // // // // //         setContent({ ...parsedData, title: res.data.title, id: subTopicId });
// // // // // //     } catch (err) { 
// // // // // //         console.error("Error fetching content:", err); 
// // // // // //         // Handle network errors (Backend down)
// // // // // //         if(err.response && err.response.data) {
// // // // // //              alert("Backend Error: " + JSON.stringify(err.response.data));
// // // // // //         }
// // // // // //     }
// // // // // //     setLoadingContent(false);
// // // // // //   };

// // // // // //   if (!roadmap) return <div className="p-10 text-center">No Roadmap Data Found. Go back to Dashboard.</div>;

// // // // // //   return (
// // // // // //     <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-gray-50">
      
// // // // // //       {/* SIDEBAR */}
// // // // // //       <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto h-full p-4 custom-scrollbar shadow-lg z-10">
// // // // // //         <Link to="/ai-dashboard" className="flex items-center gap-2 text-gray-500 mb-6 text-sm hover:text-indigo-600 transition font-medium">
// // // // // //             <ArrowLeft size={16}/> Back to Dashboard
// // // // // //         </Link>
        
// // // // // //         {roadmap.modules.map((module) => (
// // // // // //           <div key={module.id} className="mb-6">
// // // // // //             <h3 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-2 pl-2 border-l-2 border-transparent">{module.title}</h3>
// // // // // //             <ul className="space-y-1">
// // // // // //               {module.topics.map((topic) => (
// // // // // //                 <li key={topic.id}>
// // // // // //                   <button
// // // // // //                     onClick={() => handleTopicExpand(topic.id)}
// // // // // //                     className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition duration-200
// // // // // //                       ${expandedTopicId === topic.id ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
// // // // // //                   >
// // // // // //                     {topic.title}
// // // // // //                     {expandedTopicId === topic.id ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
// // // // // //                   </button>

// // // // // //                   {expandedTopicId === topic.id && (
// // // // // //                     <div className="ml-4 mt-1 border-l-2 border-indigo-100 pl-2 space-y-1">
// // // // // //                         {loadingSub ? (
// // // // // //                             <span className="text-xs text-gray-400 px-2 py-1 block">Loading concepts...</span>
// // // // // //                         ) : subTopics.length > 0 ? (
// // // // // //                             subTopics.map((sub) => (
// // // // // //                                 <button
// // // // // //                                     key={sub.id}
// // // // // //                                     onClick={() => handleSubTopicClick(sub.id)}
// // // // // //                                     className="w-full text-left px-2 py-1.5 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded flex items-center gap-2 transition"
// // // // // //                                 >
// // // // // //                                     <Layers size={12}/> {sub.title}
// // // // // //                                 </button>
// // // // // //                             ))
// // // // // //                         ) : (
// // // // // //                            <span className="text-xs text-gray-400 px-2 py-1 block">No sub-topics found.</span>
// // // // // //                         )}
// // // // // //                     </div>
// // // // // //                   )}
// // // // // //                 </li>
// // // // // //               ))}
// // // // // //             </ul>
// // // // // //           </div>
// // // // // //         ))}
// // // // // //       </aside>

// // // // // //       {/* CONTENT AREA */}
// // // // // //       <main className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-gray-50">
// // // // // //         {loadingContent ? (
// // // // // //             <div className="h-full flex flex-col items-center justify-center text-gray-500 animate-pulse">
// // // // // //                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
// // // // // //                 <p className="text-lg font-medium">AI is generating detailed notes...</p>
// // // // // //                 <p className="text-sm text-gray-400">This might take a few seconds.</p>
// // // // // //             </div>
// // // // // //         ) : content ? (
// // // // // //             <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-20">
                
// // // // // //                 {/* --- ERROR STATE UI --- */}
// // // // // //                 {content.isError ? (
// // // // // //                     <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center space-y-6 shadow-sm">
// // // // // //                         <div className="flex flex-col items-center gap-2">
// // // // // //                             <div className="p-3 bg-red-100 rounded-full text-red-600">
// // // // // //                                  <AlertCircle size={32} />
// // // // // //                             </div>
// // // // // //                             <h2 className="text-2xl font-bold text-red-700">Generation Failed</h2>
// // // // // //                         </div>
                        
// // // // // //                         <p className="text-red-600 max-w-lg mx-auto leading-relaxed">
// // // // // //                             The AI service returned an error (likely quota limit or overload) and this error was saved. 
// // // // // //                             Please wait 30 seconds and click below to try again.
// // // // // //                         </p>
                        
// // // // // //                         {/* Raw Error Box for Debugging */}
// // // // // //                         <div className="text-xs text-left bg-white p-4 border rounded-lg text-gray-500 overflow-auto max-h-40 mx-auto max-w-2xl font-mono shadow-inner">
// // // // // //                             {content.rawError}
// // // // // //                         </div>

// // // // // //                         <button 
// // // // // //                             onClick={() => handleRetry(content.id)}
// // // // // //                             className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition shadow-lg font-semibold flex items-center gap-2 mx-auto"
// // // // // //                         >
// // // // // //                             <RefreshCw size={18} /> Clear Error & Retry
// // // // // //                         </button>
// // // // // //                     </div>
// // // // // //                 ) : (
// // // // // //                     /* --- NORMAL SUCCESS UI --- */
// // // // // //                     <>
// // // // // //                         {/* Header & Definition */}
// // // // // //                         <div>
// // // // // //                             <div className="flex justify-between items-start mb-4">
// // // // // //                                 <h1 className="text-4xl font-bold text-gray-900 leading-tight">{content.title}</h1>
// // // // // //                                 <button 
// // // // // //                                     onClick={() => handleRetry(content.id)}
// // // // // //                                     title="Force Regenerate Content"
// // // // // //                                     className="text-xs bg-white border border-gray-300 text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-50 hover:text-indigo-600 transition flex items-center gap-1 shadow-sm"
// // // // // //                                 >
// // // // // //                                     <RefreshCw size={14} /> Regenerate
// // // // // //                                 </button>
// // // // // //                             </div>

// // // // // //                             <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
// // // // // //                                 <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase text-sm mb-4 tracking-wide">
// // // // // //                                     <BookOpen size={18} /> What is it?
// // // // // //                                 </div>
// // // // // //                                 <div className="text-gray-800 leading-relaxed text-lg prose">
// // // // // //                                     <ReactMarkdown>{content.definition}</ReactMarkdown>
// // // // // //                                 </div>
// // // // // //                             </section>
// // // // // //                         </div>

// // // // // //                         {/* Why is it used? */}
// // // // // //                         {content.whyUsed && (
// // // // // //                             <section className="bg-blue-50 p-8 rounded-xl border border-blue-100">
// // // // // //                                 <div className="flex items-center gap-2 text-blue-700 font-bold uppercase text-sm mb-4 tracking-wide">
// // // // // //                                     <Lightbulb size={18} /> Why do we use it?
// // // // // //                                 </div>
// // // // // //                                 <div className="text-blue-900 leading-relaxed prose prose-blue">
// // // // // //                                     <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
// // // // // //                                 </div>
// // // // // //                             </section>
// // // // // //                         )}

// // // // // //                         {/* Explanation & Example */}
// // // // // //                         {content.explanation && (
// // // // // //                             <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
// // // // // //                                  <div className="flex items-center gap-2 text-green-600 font-bold uppercase text-sm mb-4 tracking-wide">
// // // // // //                                     <FileText size={18} /> Explanation & Real Life Analogy
// // // // // //                                 </div>
// // // // // //                                 <div className="text-gray-700 leading-relaxed prose">
// // // // // //                                     <ReactMarkdown>{content.explanation}</ReactMarkdown>
// // // // // //                                     {content.realLifeExample && (
// // // // // //                                         <div className="mt-6 p-5 bg-green-50 rounded-lg text-green-800 border border-green-100 italic relative">
// // // // // //                                             <span className="absolute top-2 left-2 text-4xl text-green-200 opacity-50">"</span>
// // // // // //                                             {content.realLifeExample}
// // // // // //                                         </div>
// // // // // //                                     )}
// // // // // //                                 </div>
// // // // // //                             </section>
// // // // // //                         )}

// // // // // //                         {/* Code Example */}
// // // // // //                         {content.codeExample && (
// // // // // //                             <section className="bg-gray-900 text-gray-100 p-8 rounded-xl shadow-lg overflow-hidden">
// // // // // //                                 <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-sm mb-4 border-b border-gray-700 pb-3 tracking-wide">
// // // // // //                                     <Code size={18} /> Java Code Example
// // // // // //                                 </div>
// // // // // //                                 {/* Wrapper div to fix className error */}
// // // // // //                                 <div className="prose-invert">
// // // // // //                                     <ReactMarkdown>
// // // // // //                                         {`\`\`\`java\n${content.codeExample}\n\`\`\``}
// // // // // //                                     </ReactMarkdown>
// // // // // //                                 </div>
// // // // // //                             </section>
// // // // // //                         )}

// // // // // //                         {/* Interview Questions */}
// // // // // //                         {content.interviewQuestions && content.interviewQuestions.length > 0 && (
// // // // // //                             <section>
// // // // // //                                 <div className="flex items-center gap-2 text-gray-800 font-bold uppercase text-xl mb-6 tracking-wide">
// // // // // //                                     <HelpCircle size={24} className="text-orange-500" /> Interview Questions
// // // // // //                                 </div>
// // // // // //                                 <div className="space-y-4">
// // // // // //                                     {content.interviewQuestions.map((q, i) => (
// // // // // //                                         <details key={i} className="bg-white border border-gray-200 rounded-xl group transition-all duration-300 open:shadow-md hover:border-orange-200">
// // // // // //                                             <summary className="p-6 font-semibold text-gray-800 cursor-pointer hover:bg-gray-50 flex justify-between items-center list-none select-none rounded-xl group-open:rounded-b-none">
// // // // // //                                                 <span className="flex items-start gap-4">
// // // // // //                                                     <span className="bg-orange-100 text-orange-700 w-6 h-6 rounded-full flex items-center justify-center text-xs mt-0.5 flex-shrink-0">Q{i+1}</span>
// // // // // //                                                     <span className="leading-snug">{q.question}</span>
// // // // // //                                                 </span>
// // // // // //                                                 <ChevronDown className="transform group-open:rotate-180 transition-transform text-gray-400" size={20} />
// // // // // //                                             </summary>
// // // // // //                                             <div className="p-6 pt-2 text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn bg-gray-50/50 rounded-b-xl">
// // // // // //                                                 <span className="font-bold text-green-600 block mb-2 text-sm uppercase">Answer:</span>
// // // // // //                                                 <div className="prose prose-sm">
// // // // // //                                                     <ReactMarkdown>{q.answer}</ReactMarkdown>
// // // // // //                                                 </div>
// // // // // //                                             </div>
// // // // // //                                         </details>
// // // // // //                                     ))}
// // // // // //                                 </div>
// // // // // //                             </section>
// // // // // //                         )}
// // // // // //                     </>
// // // // // //                 )}
// // // // // //             </div>
// // // // // //         ) : (
// // // // // //             <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-white/50 rounded-2xl border-2 border-dashed border-gray-200 m-4">
// // // // // //                 <BookOpen size={48} className="mb-4 opacity-20" />
// // // // // //                 <p className="font-medium">Select a sub-topic from the sidebar to start learning.</p>
// // // // // //             </div>
// // // // // //         )}
// // // // // //       </main>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default AiStudyPage;

// // // // // import React, { useState } from 'react';
// // // // // import { useLocation, useNavigate } from 'react-router-dom';
// // // // // import axios from 'axios';
// // // // // import { ArrowLeft, BookOpen, Play, PauseCircle, MonitorPlay, CheckCircle } from 'lucide-react';

// // // // // const AiStudy = () => {
// // // // //   const location = useLocation();
// // // // //   const navigate = useNavigate();
// // // // //   const { roadmap } = location.state || {};

// // // // //   // States
// // // // //   const [activeModuleIndex, setActiveModuleIndex] = useState(null); // Kaunsa Module chal raha hai
// // // // //   const [tutorScript, setTutorScript] = useState("");
// // // // //   const [isSpeaking, setIsSpeaking] = useState(false);
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   // 🟢 1. HANDLE MODULE CLASS (Pura Module Ek Saath)
// // // // //   const handleStartClass = async (module, index) => {
// // // // //     // Agar koi aur class chal rahi hai to roko
// // // // //     window.speechSynthesis.cancel();
    
// // // // //     setActiveModuleIndex(index);
// // // // //     setLoading(true);
// // // // //     setIsSpeaking(false);

// // // // //     // Topics ki list nikalo
// // // // //     const topicList = module.topics.map(t => typeof t === 'string' ? t : t.title);

// // // // //     try {
// // // // //       // Backend ko puri list bhejo
// // // // //       const res = await axios.post("http://localhost:8080/api/ai/explain-module", { 
// // // // //         moduleName: module.moduleName,
// // // // //         topics: topicList
// // // // //       });

// // // // //       const script = typeof res.data === 'string' ? res.data : res.data.response;
      
// // // // //       setTutorScript(script);
// // // // //       speakText(script);

// // // // //     } catch (error) {
// // // // //       console.error("Class Error:", error);
// // // // //       alert("Trainer is unavailable right now.");
// // // // //     }
// // // // //     setLoading(false);
// // // // //   };

// // // // //   // 🟢 2. SPEECH LOGIC
// // // // //   const speakText = (text) => {
// // // // //     if (!text) return;
// // // // //     const speech = new SpeechSynthesisUtterance(text);
// // // // //     speech.lang = 'hi-IN'; 
// // // // //     speech.rate = 1; 
// // // // //     speech.pitch = 1;

// // // // //     speech.onstart = () => setIsSpeaking(true);
// // // // //     speech.onend = () => {
// // // // //         setIsSpeaking(false);
// // // // //         setActiveModuleIndex(null); // Reset when finished
// // // // //     };

// // // // //     window.speechSynthesis.speak(speech);
// // // // //   };

// // // // //   const handleStop = () => {
// // // // //     window.speechSynthesis.cancel();
// // // // //     setIsSpeaking(false);
// // // // //     setActiveModuleIndex(null);
// // // // //   };

// // // // //   if (!roadmap) return <div className="p-10 text-center">No Data Found</div>;

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row font-sans">
      
// // // // //       {/* ======================= */}
// // // // //       {/* 📺 LEFT: VIDEO PLAYER UI */}
// // // // //       {/* ======================= */}
// // // // //       <div className="w-full lg:w-[400px] bg-white border-r border-gray-200 p-6 flex flex-col sticky top-0 h-screen z-10 shadow-xl">
        
// // // // //         <button onClick={() => navigate('/dashboard')} className="self-start text-gray-500 mb-6 flex items-center gap-1 hover:text-black transition">
// // // // //           <ArrowLeft size={16}/> Back
// // // // //         </button>

// // // // //         {/* VIRTUAL VIDEO SCREEN */}
// // // // //         <div className="w-full aspect-video bg-black rounded-xl overflow-hidden relative shadow-2xl border-4 border-gray-800">
// // // // //             {/* Background (Classroom/Board) */}
// // // // //             <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 opacity-90"></div>
            
// // // // //             {/* AVATAR (Teacher) */}
// // // // //             <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-40 transition-all duration-300">
// // // // //                <img 
// // // // //                  src="https://cdn-icons-png.flaticon.com/512/4202/4202831.png" // Teacher Image
// // // // //                  alt="Tutor"
// // // // //                  className={`w-full h-full object-contain drop-shadow-2xl transition-transform duration-200 ${isSpeaking ? 'scale-110' : 'scale-100'}`}
// // // // //                />
// // // // //             </div>

// // // // //             {/* STATUS OVERLAY */}
// // // // //             <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
// // // // //                 <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded animate-pulse">
// // // // //                     LIVE AI CLASS
// // // // //                 </span>
// // // // //                 {loading && <span className="text-white text-xs">Generating Lecture...</span>}
// // // // //             </div>

// // // // //             {/* PLAY ICON OVERLAY (When stopped) */}
// // // // //             {!isSpeaking && !loading && (
// // // // //                 <div className="absolute inset-0 flex items-center justify-center bg-black/40">
// // // // //                     <MonitorPlay size={48} className="text-white opacity-80"/>
// // // // //                 </div>
// // // // //             )}
// // // // //         </div>

// // // // //         {/* SCRIPT / SUBTITLES */}
// // // // //         <div className="mt-6 flex-1 overflow-y-auto bg-gray-50 p-4 rounded-xl border border-gray-200">
// // // // //             <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Transcript / Subtitles</h4>
// // // // //             <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
// // // // //                 {tutorScript || "Select a module from the right to start the class."}
// // // // //             </p>
// // // // //         </div>

// // // // //         {/* CONTROLS */}
// // // // //         {isSpeaking && (
// // // // //             <button onClick={handleStop} className="mt-4 w-full bg-red-50 text-red-600 py-3 rounded-xl font-bold hover:bg-red-100 transition flex items-center justify-center gap-2">
// // // // //                 <PauseCircle size={20}/> End Class
// // // // //             </button>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* ======================= */}
// // // // //       {/* 📚 RIGHT: SYLLABUS LIST */}
// // // // //       {/* ======================= */}
// // // // //       <div className="flex-1 p-6 md:p-10 overflow-y-auto">
// // // // //         <div className="max-w-4xl mx-auto">
// // // // //             <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{roadmap.domain}</h1>
// // // // //             <p className="text-gray-500 mb-8">Detailed roadmap with AI-powered video lectures.</p>

// // // // //             <div className="space-y-8">
// // // // //             {roadmap.modules && roadmap.modules.map((module, idx) => (
// // // // //                 <div 
// // // // //                     key={idx} 
// // // // //                     className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
// // // // //                         activeModuleIndex === idx 
// // // // //                         ? 'border-indigo-500 ring-2 ring-indigo-100 shadow-lg scale-[1.01]' 
// // // // //                         : 'border-gray-200 shadow-sm hover:shadow-md'
// // // // //                     }`}
// // // // //                 >
// // // // //                     {/* MODULE HEADER (Banner) */}
// // // // //                     <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// // // // //                         <div>
// // // // //                             <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Module {idx + 1}</span>
// // // // //                             <h3 className="text-xl font-bold text-gray-900 mt-1">{module.moduleName}</h3>
// // // // //                             <p className="text-sm text-gray-500 mt-1">{module.topics ? module.topics.length : 0} Topics Included</p>
// // // // //                         </div>
                        
// // // // //                         {/* 🟢 MAIN BUTTON: WATCH CLASS */}
// // // // //                         <button 
// // // // //                             onClick={() => handleStartClass(module, idx)}
// // // // //                             disabled={loading || isSpeaking}
// // // // //                             className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition shadow-lg transform active:scale-95 ${
// // // // //                                 activeModuleIndex === idx 
// // // // //                                 ? 'bg-indigo-600' 
// // // // //                                 : 'bg-black hover:bg-gray-800'
// // // // //                             }`}
// // // // //                         >
// // // // //                             {activeModuleIndex === idx && loading ? (
// // // // //                                 <>Loading...</>
// // // // //                             ) : activeModuleIndex === idx && isSpeaking ? (
// // // // //                                 <><MonitorPlay size={18} className="animate-pulse"/> Now Playing</>
// // // // //                             ) : (
// // // // //                                 <><Play size={18} fill="currentColor"/> Watch Class</>
// // // // //                             )}
// // // // //                         </button>
// // // // //                     </div>

// // // // //                     {/* TOPICS LIST (Read Only) */}
// // // // //                     <div className="p-6 bg-white">
// // // // //                         <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
// // // // //                             {module.topics && module.topics.map((topic, tIdx) => (
// // // // //                                 <li key={tIdx} className="flex items-center gap-3 text-sm text-gray-600 p-2 rounded hover:bg-gray-50">
// // // // //                                     <CheckCircle size={16} className="text-gray-300"/>
// // // // //                                     {typeof topic === 'string' ? topic : topic.title}
// // // // //                                 </li>
// // // // //                             ))}
// // // // //                         </ul>
// // // // //                     </div>
// // // // //                 </div>
// // // // //             ))}
// // // // //             </div>
// // // // //         </div>
// // // // //       </div>

// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default AiStudy;

// // // // import React, { useState, useEffect } from 'react';
// // // // import { useLocation, Link } from 'react-router-dom';
// // // // import axios from 'axios';
// // // // import ReactMarkdown from 'react-markdown';
// // // // import 'highlight.js/styles/github-dark.css'; 
// // // // import { 
// // // //     FileText, ChevronRight, ChevronDown, Code, 
// // // //     Lightbulb, ArrowLeft, Layers, HelpCircle, BookOpen, AlertCircle, RefreshCw,
// // // //     Play, PauseCircle, MonitorPlay, X
// // // // } from 'lucide-react';

// // // // const API_URL = "http://localhost:8080/api/ai-learning";
// // // // const TUTOR_API_URL = "http://localhost:8080/api/ai-learning"; // Assuming your tutor endpoint is here

// // // // const AiStudyPage = () => {
// // // //   const location = useLocation();
// // // //   const { roadmap } = location.state || {}; 

// // // //   // --- EXISTING STATES ---
// // // //   const [expandedTopicId, setExpandedTopicId] = useState(null);
// // // //   const [subTopics, setSubTopics] = useState([]);
// // // //   const [content, setContent] = useState(null);
// // // //   const [loadingSub, setLoadingSub] = useState(false);
// // // //   const [loadingContent, setLoadingContent] = useState(false);

// // // //   // --- 🟢 NEW VIDEO TUTOR STATES ---
// // // //   const [activeModuleId, setActiveModuleId] = useState(null); // Which module is playing
// // // //   const [tutorScript, setTutorScript] = useState("");
// // // //   const [isSpeaking, setIsSpeaking] = useState(false);
// // // //   const [loadingVideo, setLoadingVideo] = useState(false);
// // // //   const [showVideoPlayer, setShowVideoPlayer] = useState(false);

// // // //   // Stop audio when leaving page
// // // //   useEffect(() => {
// // // //     return () => {
// // // //         window.speechSynthesis.cancel();
// // // //     };
// // // //   }, []);

// // // //   // =========================================================
// // // //   // 🟢 1. VIDEO TUTOR LOGIC (Text-to-Speech + API)
// // // //   // =========================================================

// // // //   const handleStartModuleClass = async (module) => {
// // // //     // Stop any existing audio
// // // //     window.speechSynthesis.cancel();
    
// // // //     setActiveModuleId(module.id);
// // // //     setLoadingVideo(true);
// // // //     setIsSpeaking(false);
// // // //     setShowVideoPlayer(true); // Open the video player panel
// // // //     setContent(null); // Clear text content to focus on video (optional)

// // // //     // Gather all topics to create a full lecture context
// // // //     // Assuming module.topics is an array of objects { title: "..." }
// // // //     const topicList = module.topics.map(t => t.title);

// // // //     try {
// // // //         // Call the endpoint we created earlier for Full Module Explanation
// // // //         const res = await axios.post(`${TUTOR_API_URL}/explain-module`, { 
// // // //             moduleName: module.title || module.moduleName,
// // // //             topics: topicList
// // // //         });

// // // //         const script = typeof res.data === 'string' ? res.data : res.data.response;
// // // //         setTutorScript(script);
// // // //         speakText(script);

// // // //     } catch (error) {
// // // //         console.error("Tutor Error:", error);
// // // //         alert("The AI Tutor is currently unavailable.");
// // // //         setLoadingVideo(false);
// // // //         setActiveModuleId(null);
// // // //     }
// // // //   };

// // // //   const speakText = (text) => {
// // // //     if (!text) return;
// // // //     setLoadingVideo(false); // Script loaded
    
// // // //     const speech = new SpeechSynthesisUtterance(text);
// // // //     speech.lang = 'hi-IN'; // Hinglish Accent
// // // //     speech.rate = 1;
// // // //     speech.pitch = 1;

// // // //     speech.onstart = () => setIsSpeaking(true);
// // // //     speech.onend = () => {
// // // //         setIsSpeaking(false);
// // // //         setActiveModuleId(null);
// // // //     };

// // // //     window.speechSynthesis.speak(speech);
// // // //   };

// // // //   const handleStopClass = () => {
// // // //     window.speechSynthesis.cancel();
// // // //     setIsSpeaking(false);
// // // //     setActiveModuleId(null);
// // // //   };

// // // //   const closeVideoPlayer = () => {
// // // //       handleStopClass();
// // // //       setShowVideoPlayer(false);
// // // //   };

// // // //   // =========================================================
// // // //   // 🟠 2. EXISTING TEXT CONTENT LOGIC
// // // //   // =========================================================

// // // //   const handleRetry = async (subTopicId) => {
// // // //     if (!window.confirm("This will delete the saved error message and try asking AI again. Proceed?")) return;
// // // //     setLoadingContent(true);
// // // //     try {
// // // //         await axios.delete(`${API_URL}/subtopic/${subTopicId}/clear`);
// // // //         await handleSubTopicClick(subTopicId);
// // // //     } catch (err) {
// // // //         console.error("Retry failed:", err);
// // // //         setLoadingContent(false);
// // // //     }
// // // //   };

// // // //   const handleTopicExpand = async (topicId) => {
// // // //     if (expandedTopicId === topicId) {
// // // //         setExpandedTopicId(null); 
// // // //         return;
// // // //     }
// // // //     setExpandedTopicId(topicId);
// // // //     setLoadingSub(true);
// // // //     setSubTopics([]); 

// // // //     try {
// // // //         const res = await axios.get(`${API_URL}/topic/${topicId}/expand`);
// // // //         setSubTopics(res.data);
// // // //     } catch (err) { 
// // // //         console.error("Error fetching subtopics:", err); 
// // // //     }
// // // //     setLoadingSub(false);
// // // //   };

// // // //   const handleSubTopicClick = async (subTopicId) => {
// // // //     // If video is playing, maybe pause it or keep it? Let's keep it independent.
// // // //     setLoadingContent(true);
// // // //     setContent(null);
// // // //     try {
// // // //         const res = await axios.get(`${API_URL}/subtopic/${subTopicId}/content`);
        
// // // //         let parsedData;
// // // //         let isErrorState = false;

// // // //         if (res.data.contentJson && (
// // // //             res.data.contentJson.includes('"error"') || 
// // // //             res.data.contentJson.includes("429") || 
// // // //             res.data.contentJson.includes("Quota")
// // // //         )) {
// // // //             isErrorState = true;
// // // //             parsedData = { 
// // // //                 title: res.data.title, 
// // // //                 isError: true, 
// // // //                 rawError: res.data.contentJson 
// // // //             };
// // // //         } else {
// // // //             try {
// // // //                 parsedData = JSON.parse(res.data.contentJson);
// // // //             } catch (e) {
// // // //                 parsedData = { definition: res.data.contentJson, title: res.data.title };
// // // //             }
// // // //         }
// // // //         setContent({ ...parsedData, title: res.data.title, id: subTopicId });
// // // //     } catch (err) { 
// // // //         console.error("Error fetching content:", err); 
// // // //         if(err.response && err.response.data) {
// // // //              alert("Backend Error: " + JSON.stringify(err.response.data));
// // // //         }
// // // //     }
// // // //     setLoadingContent(false);
// // // //   };

// // // //   if (!roadmap) return <div className="p-10 text-center">No Roadmap Data Found. Go back to Dashboard.</div>;

// // // //   return (
// // // //     <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-gray-50 font-sans">
      
// // // //       {/* ======================= */}
// // // //       {/* 🟢 SIDEBAR (NAVIGATION) */}
// // // //       {/* ======================= */}
// // // //       <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto h-full p-4 custom-scrollbar shadow-lg z-20 flex-shrink-0">
// // // //         <Link to="/ai-dashboard" className="flex items-center gap-2 text-gray-500 mb-6 text-sm hover:text-indigo-600 transition font-medium">
// // // //             <ArrowLeft size={16}/> Back to Dashboard
// // // //         </Link>
        
// // // //         {roadmap.modules.map((module) => (
// // // //           <div key={module.id} className="mb-8">
// // // //             {/* Module Header with Play Button */}
// // // //             <div className="flex justify-between items-center mb-3 pl-2 border-l-4 border-indigo-500">
// // // //                 <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wider">{module.title || module.moduleName}</h3>
                
// // // //                 {/* 🟢 WATCH CLASS BUTTON */}
// // // //                 <button 
// // // //                     onClick={() => handleStartModuleClass(module)}
// // // //                     className={`text-xs flex items-center gap-1 px-2 py-1 rounded transition ${
// // // //                         activeModuleId === module.id 
// // // //                         ? 'bg-red-100 text-red-600 animate-pulse font-bold' 
// // // //                         : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'
// // // //                     }`}
// // // //                 >
// // // //                     {activeModuleId === module.id ? <MonitorPlay size={12}/> : <Play size={12}/>}
// // // //                     {activeModuleId === module.id ? "Playing" : "Watch"}
// // // //                 </button>
// // // //             </div>

// // // //             <ul className="space-y-1">
// // // //               {module.topics.map((topic) => (
// // // //                 <li key={topic.id}>
// // // //                   <button
// // // //                     onClick={() => handleTopicExpand(topic.id)}
// // // //                     className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition duration-200
// // // //                       ${expandedTopicId === topic.id ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
// // // //                   >
// // // //                     <span className="truncate">{topic.title}</span>
// // // //                     {expandedTopicId === topic.id ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
// // // //                   </button>

// // // //                   {expandedTopicId === topic.id && (
// // // //                     <div className="ml-4 mt-1 border-l-2 border-indigo-100 pl-2 space-y-1">
// // // //                         {loadingSub ? (
// // // //                             <span className="text-xs text-gray-400 px-2 py-1 block">Loading concepts...</span>
// // // //                         ) : subTopics.length > 0 ? (
// // // //                             subTopics.map((sub) => (
// // // //                                 <button
// // // //                                     key={sub.id}
// // // //                                     onClick={() => handleSubTopicClick(sub.id)}
// // // //                                     className="w-full text-left px-2 py-1.5 text-xs text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded flex items-center gap-2 transition"
// // // //                                 >
// // // //                                     <Layers size={12}/> {sub.title}
// // // //                                 </button>
// // // //                             ))
// // // //                         ) : (
// // // //                            <span className="text-xs text-gray-400 px-2 py-1 block">No sub-topics found.</span>
// // // //                         )}
// // // //                     </div>
// // // //                   )}
// // // //                 </li>
// // // //               ))}
// // // //             </ul>
// // // //           </div>
// // // //         ))}
// // // //       </aside>

// // // //       {/* ======================= */}
// // // //       {/* 🟢 MAIN CONTENT AREA    */}
// // // //       {/* ======================= */}
// // // //       <main className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50 relative">
        
// // // //         {/* ------------------------------------------- */}
// // // //         {/* 🎬 VIDEO PLAYER PANEL (STICKY TOP)          */}
// // // //         {/* ------------------------------------------- */}
// // // //         {showVideoPlayer && (
// // // //             <div className="sticky top-0 z-10 bg-gray-900 text-white shadow-xl border-b border-gray-700 transition-all duration-500">
// // // //                 <div className="max-w-5xl mx-auto p-4 flex flex-col md:flex-row gap-6">
                    
// // // //                     {/* AVATAR / SCREEN */}
// // // //                     <div className="w-full md:w-1/3 aspect-video bg-black rounded-lg relative overflow-hidden border border-gray-700 shadow-2xl">
// // // //                         {/* Background */}
// // // //                         <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-80"></div>
                        
// // // //                         {/* Avatar Image */}
// // // //                         <img 
// // // //                              src="https://cdn-icons-png.flaticon.com/512/4202/4202831.png" 
// // // //                              alt="Tutor"
// // // //                              className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-32 transition-transform duration-200 ${isSpeaking ? 'scale-110' : 'scale-100'}`}
// // // //                         />

// // // //                         {/* Loading State */}
// // // //                         {loadingVideo && (
// // // //                             <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
// // // //                                 <div className="text-xs font-bold animate-pulse">GENERATING LECTURE...</div>
// // // //                             </div>
// // // //                         )}
// // // //                     </div>

// // // //                     {/* CONTROLS & TRANSCRIPT */}
// // // //                     <div className="flex-1 flex flex-col justify-between">
// // // //                         <div>
// // // //                             <div className="flex justify-between items-start">
// // // //                                 <h2 className="text-lg font-bold text-indigo-400 mb-2">AI Classroom</h2>
// // // //                                 <button onClick={closeVideoPlayer} className="text-gray-400 hover:text-white"><X size={20}/></button>
// // // //                             </div>
// // // //                             <div className="h-32 overflow-y-auto bg-gray-800 p-3 rounded text-sm text-gray-300 leading-relaxed border border-gray-700 custom-scrollbar">
// // // //                                 {tutorScript || "Waiting for class to start..."}
// // // //                             </div>
// // // //                         </div>

// // // //                         <div className="mt-4 flex gap-3">
// // // //                             {isSpeaking ? (
// // // //                                 <button onClick={handleStopClass} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition">
// // // //                                     <PauseCircle size={16}/> Pause Class
// // // //                                 </button>
// // // //                             ) : (
// // // //                                 <button onClick={() => speakText(tutorScript)} disabled={!tutorScript} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition disabled:opacity-50">
// // // //                                     <Play size={16}/> Resume
// // // //                                 </button>
// // // //                             )}
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //             </div>
// // // //         )}

// // // //         {/* ------------------------------------------- */}
// // // //         {/* 📝 TEXT CONTENT AREA (SCROLLABLE BELOW)     */}
// // // //         {/* ------------------------------------------- */}
// // // //         <div className="p-8 pb-20">
// // // //             {loadingContent ? (
// // // //                 <div className="h-96 flex flex-col items-center justify-center text-gray-500 animate-pulse">
// // // //                     <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
// // // //                     <p className="text-lg font-medium">AI is generating detailed notes...</p>
// // // //                 </div>
// // // //             ) : content ? (
// // // //                 <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
                    
// // // //                     {/* Error State UI */}
// // // //                     {content.isError ? (
// // // //                         <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center space-y-6 shadow-sm">
// // // //                             <div className="flex flex-col items-center gap-2">
// // // //                                 <div className="p-3 bg-red-100 rounded-full text-red-600"><AlertCircle size={32} /></div>
// // // //                                 <h2 className="text-2xl font-bold text-red-700">Generation Failed</h2>
// // // //                             </div>
// // // //                             <p className="text-red-600 max-w-lg mx-auto leading-relaxed">
// // // //                                 The AI service returned an error. Please wait 30 seconds and try again.
// // // //                             </p>
// // // //                             <button onClick={() => handleRetry(content.id)} className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition shadow-lg font-semibold flex items-center gap-2 mx-auto">
// // // //                                 <RefreshCw size={18} /> Retry
// // // //                             </button>
// // // //                         </div>
// // // //                     ) : (
// // // //                         /* Normal Content UI */
// // // //                         <>
// // // //                             {/* Title & Actions */}
// // // //                             <div className="flex justify-between items-start mb-4">
// // // //                                 <h1 className="text-4xl font-bold text-gray-900 leading-tight">{content.title}</h1>
// // // //                                 <button onClick={() => handleRetry(content.id)} title="Regenerate" className="text-xs bg-white border border-gray-300 text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-50 hover:text-indigo-600 transition flex items-center gap-1 shadow-sm">
// // // //                                     <RefreshCw size={14} /> Regenerate
// // // //                                 </button>
// // // //                             </div>

// // // //                             {/* Definition */}
// // // //                             <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
// // // //                                 <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase text-sm mb-4 tracking-wide">
// // // //                                     <BookOpen size={18} /> What is it?
// // // //                                 </div>
// // // //                                 <div className="text-gray-800 leading-relaxed text-lg prose">
// // // //                                     <ReactMarkdown>{content.definition}</ReactMarkdown>
// // // //                                 </div>
// // // //                             </section>

// // // //                             {/* Why Used */}
// // // //                             {content.whyUsed && (
// // // //                                 <section className="bg-blue-50 p-8 rounded-xl border border-blue-100">
// // // //                                     <div className="flex items-center gap-2 text-blue-700 font-bold uppercase text-sm mb-4 tracking-wide">
// // // //                                         <Lightbulb size={18} /> Why do we use it?
// // // //                                     </div>
// // // //                                     <div className="text-blue-900 leading-relaxed prose prose-blue">
// // // //                                         <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
// // // //                                     </div>
// // // //                                 </section>
// // // //                             )}

// // // //                             {/* Explanation */}
// // // //                             {content.explanation && (
// // // //                                 <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
// // // //                                      <div className="flex items-center gap-2 text-green-600 font-bold uppercase text-sm mb-4 tracking-wide">
// // // //                                         <FileText size={18} /> Explanation & Analogy
// // // //                                     </div>
// // // //                                     <div className="text-gray-700 leading-relaxed prose">
// // // //                                         <ReactMarkdown>{content.explanation}</ReactMarkdown>
// // // //                                         {content.realLifeExample && (
// // // //                                             <div className="mt-6 p-5 bg-green-50 rounded-lg text-green-800 border border-green-100 italic relative">
// // // //                                                 <span className="absolute top-2 left-2 text-4xl text-green-200 opacity-50">"</span>
// // // //                                                 {content.realLifeExample}
// // // //                                             </div>
// // // //                                         )}
// // // //                                     </div>
// // // //                                 </section>
// // // //                             )}

// // // //                             {/* Code Example */}
// // // //                             {content.codeExample && (
// // // //                                 <section className="bg-gray-900 text-gray-100 p-8 rounded-xl shadow-lg overflow-hidden">
// // // //                                     <div className="flex items-center gap-2 text-purple-400 font-bold uppercase text-sm mb-4 border-b border-gray-700 pb-3 tracking-wide">
// // // //                                         <Code size={18} /> Code Example
// // // //                                     </div>
// // // //                                     <div className="prose-invert">
// // // //                                         <ReactMarkdown>{`\`\`\`java\n${content.codeExample}\n\`\`\``}</ReactMarkdown>
// // // //                                     </div>
// // // //                                 </section>
// // // //                             )}

// // // //                             {/* Interview Questions */}
// // // //                             {content.interviewQuestions && content.interviewQuestions.length > 0 && (
// // // //                                 <section>
// // // //                                     <div className="flex items-center gap-2 text-gray-800 font-bold uppercase text-xl mb-6 tracking-wide">
// // // //                                         <HelpCircle size={24} className="text-orange-500" /> Interview Questions
// // // //                                     </div>
// // // //                                     <div className="space-y-4">
// // // //                                         {content.interviewQuestions.map((q, i) => (
// // // //                                             <details key={i} className="bg-white border border-gray-200 rounded-xl group transition-all duration-300 open:shadow-md hover:border-orange-200">
// // // //                                                 <summary className="p-6 font-semibold text-gray-800 cursor-pointer hover:bg-gray-50 flex justify-between items-center list-none select-none rounded-xl group-open:rounded-b-none">
// // // //                                                     <span className="flex items-start gap-4">
// // // //                                                         <span className="bg-orange-100 text-orange-700 w-6 h-6 rounded-full flex items-center justify-center text-xs mt-0.5 flex-shrink-0">Q{i+1}</span>
// // // //                                                         <span className="leading-snug">{q.question}</span>
// // // //                                                     </span>
// // // //                                                     <ChevronDown className="transform group-open:rotate-180 transition-transform text-gray-400" size={20} />
// // // //                                                 </summary>
// // // //                                                 <div className="p-6 pt-2 text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn bg-gray-50/50 rounded-b-xl">
// // // //                                                     <span className="font-bold text-green-600 block mb-2 text-sm uppercase">Answer:</span>
// // // //                                                     <div className="prose prose-sm"><ReactMarkdown>{q.answer}</ReactMarkdown></div>
// // // //                                                 </div>
// // // //                                             </details>
// // // //                                         ))}
// // // //                                     </div>
// // // //                                 </section>
// // // //                             )}
// // // //                         </>
// // // //                     )}
// // // //                 </div>
// // // //             ) : !showVideoPlayer && (
// // // //                 <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-white/50 rounded-2xl border-2 border-dashed border-gray-200 m-4 mt-20">
// // // //                     <BookOpen size={48} className="mb-4 opacity-20" />
                    


// // // //                     <p className="font-medium text-lg text-gray-500">Select a sub-topic to read notes</p>
// // // //                     <p className="text-sm mt-2">OR click <span className="font-bold text-black border px-1 rounded">Watch</span> on any module for a Video Class.</p>
// // // //                 </div>
// // // //             )}
// // // //         </div>
// // // //       </main>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AiStudyPage;



// // import React, { useState, useEffect } from 'react';
// // import { useLocation, Link } from 'react-router-dom';
// // import axios from 'axios';
// // import ReactMarkdown from 'react-markdown';
// // import 'highlight.js/styles/github-dark.css';
// // import {
// //   FileText, ChevronRight, ChevronDown, Code,
// //   Lightbulb, ArrowLeft, Layers,
// //   BookOpen, RefreshCw,
// //   Play, PauseCircle
// // } from 'lucide-react';

// // const API_URL = "http://localhost:8080/api/ai-learning";

// // const AiStudyPage = () => {
// //   const location = useLocation();
// //   const { roadmap } = location.state || {};

// //   // ---------------- NORMAL STATES ----------------
// //   const [expandedTopicId, setExpandedTopicId] = useState(null);
// //   const [subTopics, setSubTopics] = useState([]);
// //   const [content, setContent] = useState(null);
// //   const [loadingSub, setLoadingSub] = useState(false);
// //   const [loadingContent, setLoadingContent] = useState(false);

// //   // ---------------- LECTURE STATES ----------------
// //   const [lectureMode, setLectureMode] = useState(false);
// //   const [teacherText, setTeacherText] = useState("");
// //   const [lectureParts, setLectureParts] = useState([]);
// //   const [currentIndex, setCurrentIndex] = useState(0);
// //   const [isSpeaking, setIsSpeaking] = useState(false);

// //   useEffect(() => {
// //     return () => window.speechSynthesis.cancel();
// //   }, []);

// //   // ---------------- SPEECH ----------------
// //   const speak = (text) =>
// //     new Promise(resolve => {
// //       const u = new SpeechSynthesisUtterance(text);
// //       u.lang = "hi-IN";
// //       u.rate = 0.95;
// //       u.onstart = () => setIsSpeaking(true);
// //       u.onend = () => {
// //         setIsSpeaking(false);
// //         resolve();
// //       };
// //       window.speechSynthesis.speak(u);
// //     });

// //   const startLectureFlow = async (parts) => {
// //     for (let i = 0; i < parts.length; i++) {
// //       setCurrentIndex(i);
// //       setTeacherText(parts[i]);
// //       await speak(parts[i]);
// //       await new Promise(r => setTimeout(r, 600));
// //     }
// //   };

// //   const stopLecture = () => {
// //     window.speechSynthesis.cancel();
// //     setIsSpeaking(false);
// //     setLectureMode(false);
// //   };

// //   // ---------------- WATCH MODULE ----------------
// //   const handleWatchModule = async (module) => {
// //     stopLecture();
// //     setLectureMode(true);
// //     setTeacherText("Class shuru ho rahi hai...");
// //     setLectureParts([]);

// //     const res = await axios.post(`${API_URL}/explain-module`, {
// //       moduleName: module.title,
// //       topics: module.topics.map(t => t.title)
// //     });

// //     const parts = res.data.split('---').map(p => p.trim()).filter(Boolean);
// //     setLectureParts(parts);
// //     startLectureFlow(parts);
// //   };

// //   // ---------------- WATCH TOPIC ----------------
// //   const handleWatchTopic = async (moduleTitle, topic) => {
// //     stopLecture();
// //     setLectureMode(true);
// //     setTeacherText("Topic explain ho raha hai...");
// //     setLectureParts([]);

// //     const res = await axios.post(`${API_URL}/explain-topic`, {
// //       moduleName: moduleTitle,
// //       topicName: topic.title
// //     });

// //     const parts = res.data.split('---').map(p => p.trim()).filter(Boolean);
// //     setLectureParts(parts);
// //     startLectureFlow(parts);
// //   };

// //   // ---------------- SIDEBAR ----------------
// //   const handleTopicExpand = async (topicId) => {
// //     if (expandedTopicId === topicId) {
// //       setExpandedTopicId(null);
// //       return;
// //     }
// //     setExpandedTopicId(topicId);
// //     setLoadingSub(true);
// //     const res = await axios.get(`${API_URL}/topic/${topicId}/expand`);
// //     setSubTopics(res.data);
// //     setLoadingSub(false);
// //   };

// //   const handleSubTopicClick = async (subTopicId) => {
// //     stopLecture();
// //     setLoadingContent(true);
// //     const res = await axios.get(`${API_URL}/subtopic/${subTopicId}/content`);
// //     try {
// //       setContent(JSON.parse(res.data.contentJson));
// //     } catch {
// //       setContent({ definition: res.data.contentJson });
// //     }
// //     setLoadingContent(false);
// //   };

// //   const handleRetry = async (id) => {
// //     if (!window.confirm("Retry content generation?")) return;
// //     await axios.delete(`${API_URL}/subtopic/${id}/clear`);
// //     handleSubTopicClick(id);
// //   };

// //   if (!roadmap) {
// //     return <div className="p-10 text-center">No Roadmap Data Found</div>;
// //   }

// //   // ================= UI =================
// //   return (
// //     <div className="flex h-[calc(100vh-80px)] bg-gray-50 overflow-hidden">

// //       {/* ============== SIDEBAR ============== */}
// //       <aside className="w-80 bg-white border-r overflow-y-auto p-4 shadow-lg">
// //         <Link to="/ai-dashboard" className="flex items-center gap-2 text-gray-500 mb-6">
// //           <ArrowLeft size={16} /> Back to Dashboard
// //         </Link>

// //         {roadmap.modules.map(module => (
// //           <div key={module.id} className="mb-6">

// //             {/* MODULE HEADER */}
// //             <div className="flex justify-between items-center mb-2">
// //               <h3 className="font-bold text-xs uppercase text-gray-400">
// //                 {module.title}
// //               </h3>
// //               <button
// //                 onClick={() => handleWatchModule(module)}
// //                 className="text-xs text-indigo-600 flex items-center gap-1"
// //               >
// //                 <Play size={12} /> Watch
// //               </button>
// //             </div>

// //             {/* TOPICS */}
// //             {module.topics.map(topic => (
// //               <div key={topic.id}>

// //                 {/* TOPIC + WATCH (SAME LINE) */}
// //                 <div className="w-full px-3 py-2 rounded-lg text-sm flex justify-between items-center hover:bg-gray-100">
// //                   <button onClick={() => handleTopicExpand(topic.id)}>
// //                     {topic.title}
// //                   </button>

// //                   <button
// //                     onClick={() => handleWatchTopic(module.title, topic)}
// //                     className="text-xs text-indigo-600 flex items-center gap-1"
// //                   >
// //                     <Play size={12} /> Watch
// //                   </button>
// //                 </div>

// //                 {/* SUBTOPICS */}
// //                 {expandedTopicId === topic.id && (
// //                   <div className="ml-4 border-l pl-2">
// //                     {loadingSub ? (
// //                       <span className="text-xs text-gray-400">Loading...</span>
// //                     ) : (
// //                       subTopics.map(sub => (
// //                         <button
// //                           key={sub.id}
// //                           onClick={() => handleSubTopicClick(sub.id)}
// //                           className="block text-xs text-gray-600 py-1 hover:text-indigo-600"
// //                         >
// //                           <Layers size={12} /> {sub.title}
// //                         </button>
// //                       ))
// //                     )}
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </div>
// //         ))}
// //       </aside>

// //       {/* ============== RIGHT PANEL ============== */}
// //       <main className="flex-1 overflow-y-auto p-8">

// //         {lectureMode ? (
// //           <div className="h-full flex flex-col">

// //             {/* TEACHER IMAGE */}
// //             <div className="h-2/5 flex items-center justify-center bg-gradient-to-b from-gray-800 to-black rounded-xl">
// //               <img
// //                 src="https://cdn-icons-png.flaticon.com/512/4202/4202831.png"
// //                 alt="Teacher"
// //                 className={`w-36 h-36 rounded-full transition-transform ${
// //                   isSpeaking ? "scale-110" : "scale-100"
// //                 }`}
// //               />
// //             </div>

// //             {/* LECTURE TEXT */}
// //             <div className="flex-1 bg-gray-900 text-white p-6 rounded-xl mt-4 flex flex-col">
// //               <div className="flex-1 overflow-y-auto text-left text-lg leading-8 whitespace-pre-line pr-2">
// //                 {teacherText}
// //               </div>

// //               <div className="mt-6 flex justify-center">
// //                 <button
// //                   onClick={stopLecture}
// //                   className="bg-red-600 px-6 py-3 rounded-full flex gap-2"
// //                 >
// //                   <PauseCircle size={18} /> Pause
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         ) : loadingContent ? (
// //           <div className="h-full flex items-center justify-center text-gray-500">
// //             Loading content...
// //           </div>
// //         ) : content ? (
// //           <div className="max-w-4xl mx-auto space-y-8">

// //             <div className="flex justify-between items-start">
// //               <h1 className="text-4xl font-bold">{content.title}</h1>
// //               <button
// //                 onClick={() => handleRetry(content.id)}
// //                 className="text-xs text-gray-500 flex items-center gap-1"
// //               >
// //                 <RefreshCw size={14} /> Retry
// //               </button>
// //             </div>

// //             <section className="bg-white p-6 rounded-xl shadow">
// //               <BookOpen size={16} className="inline mr-2" />
// //               <ReactMarkdown>{content.definition}</ReactMarkdown>
// //             </section>

// //             {content.whyUsed && (
// //               <section className="bg-blue-50 p-6 rounded-xl">
// //                 <Lightbulb size={16} className="inline mr-2" />
// //                 <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
// //               </section>
// //             )}

// //             {content.explanation && (
// //               <section className="bg-white p-6 rounded-xl shadow">
// //                 <FileText size={16} className="inline mr-2" />
// //                 <ReactMarkdown>{content.explanation}</ReactMarkdown>
// //               </section>
// //             )}

// //             {content.codeExample && (
// //               <section className="bg-gray-900 text-white p-6 rounded-xl">
// //                 <Code size={16} className="inline mr-2 text-purple-400" />
// //                 <pre>{content.codeExample}</pre>
// //               </section>
// //             )}
// //           </div>
// //         ) : (
// //           <div className="h-full flex items-center justify-center text-gray-400">
// //             <BookOpen size={40} className="opacity-20 mr-2" />
// //             Select a sub-topic or click Watch
// //           </div>
// //         )}
// //       </main>
// //     </div>
// //   );
// // };

// // export default AiStudyPage;


// import React, { useState, useEffect, useRef } from "react";
// import { useLocation, Link } from "react-router-dom";
// import axios from "axios";
// import ReactMarkdown from "react-markdown";
// import {
//   ArrowLeft,
//   ChevronRight,
//   ChevronDown,
//   Play,
//   PauseCircle,
//   Layers,
//   BookOpen,
//   RefreshCw,
//   FileText,
//   Lightbulb,
//   Code,
//   HelpCircle,
// } from "lucide-react";

// const API_URL = "http://localhost:8080/api/ai-learning";

// const AiStudyPage = () => {
//   const location = useLocation();
//   const { roadmap } = location.state || {};

//   // ================= NORMAL STATES =================
//   // const [expandedTopicId, setExpandedTopicId] = useState(null);
//   // const [subTopics, setSubTopics] = useState([]);
//   const [content, setContent] = useState(null);
//   // const [loadingSub, setLoadingSub] = useState(false);
//   const [loadingContent, setLoadingContent] = useState(false);

//   // ================= LECTURE STATES =================
//   const [lectureMode, setLectureMode] = useState(false);
//   const [lectureParts, setLectureParts] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [teacherText, setTeacherText] = useState("");
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const pausedRef = useRef(false);

//   useEffect(() => {
//     return () => window.speechSynthesis.cancel();
//   }, []);

//   // ================= SPEECH =================
//   const speak = (text) =>
//     new Promise((resolve) => {
//       const u = new SpeechSynthesisUtterance(text);
//       u.lang = "hi-IN";
//       u.rate = 0.95;

//       u.onstart = () => setIsSpeaking(true);
//       u.onend = () => {
//         setIsSpeaking(false);
//         resolve();
//       };

//       window.speechSynthesis.speak(u);
//     });

//   const playLecture = async (parts, start = 0) => {
//     pausedRef.current = false;
//     for (let i = start; i < parts.length; i++) {
//       if (pausedRef.current) break;
//       setCurrentIndex(i);
//       setTeacherText(parts[i]);
//       await speak(parts[i]);
//       await new Promise((r) => setTimeout(r, 600));
//     }
//   };

//   const pauseLecture = () => {
//     pausedRef.current = true;
//     window.speechSynthesis.cancel();
//     setIsSpeaking(false);
//   };

//   const resumeLecture = () => {
//     playLecture(lectureParts, currentIndex);
//   };

//   // ================= WATCH =================
//   const watchModule = async (module) => {
//     pauseLecture();
//     setLectureMode(true);
//     setTeacherText("Class shuru ho rahi hai...");

//     const res = await axios.post(`${API_URL}/explain-module`, {
//       moduleName: module.title,
//       topics: module.topics.map((t) => t.title),
//     });

//     const parts = res.data.split("---").map((p) => p.trim());
//     setLectureParts(parts);
//     playLecture(parts);
//   };

//   const watchTopic = async (moduleTitle, topicTitle) => {
//     pauseLecture();
//     setLectureMode(true);
//     setTeacherText("Topic samajhte hain...");

//     const res = await axios.post(`${API_URL}/explain-topic`, {
//       moduleName: moduleTitle,
//       topicName: topicTitle,
//     });

//     const parts = res.data.split("---").map((p) => p.trim());
//     setLectureParts(parts);
//     playLecture(parts);
//   };

//   // ================= SIDEBAR =================
//   const expandTopic = async (topicId) => {
//     if (expandedTopicId === topicId) {
//       setExpandedTopicId(null);
//       return;
//     }
//     setExpandedTopicId(topicId);
//     setLoadingSub(true);
//     const res = await axios.get(`${API_URL}/topic/${topicId}/expand`);
//     setSubTopics(res.data);
//     setLoadingSub(false);
//   };

//   const openSubTopic = async (id) => {
//     setLectureMode(false);
//     setLoadingContent(true);
//     const res = await axios.get(`${API_URL}/subtopic/${id}/content`);
//     try {
//       setContent({ ...JSON.parse(res.data.contentJson), id });
//     } catch {
//       setContent({ definition: res.data.contentJson, id });
//     }
//     setLoadingContent(false);
//   };

//   const retry = async (id) => {
//     await axios.delete(`${API_URL}/subtopic/${id}/clear`);
//     openSubTopic(id);
//   };

//   if (!roadmap) return <div className="p-10 text-center">No Roadmap Found</div>;

//   // ================= UI =================
//   return (
//     <div className="flex h-[calc(100vh-80px)] bg-gray-50 overflow-hidden">
//       {/* ================= SIDEBAR ================= */}
//       <aside className="w-80 bg-white border-r shadow-lg overflow-y-auto p-4">
//         <Link
//           to="/ai-dashboard"
//           className="flex items-center gap-2 text-sm text-gray-500 mb-6"
//         >
//           <ArrowLeft size={16} /> Back to Dashboard
//         </Link>

//         {roadmap.modules.map((module) => (
//           <div key={module.id} className="mb-6">
//             <div className="flex justify-between items-center mb-2">
//               <h3 className="text-xs font-bold uppercase text-gray-400">
//                 {module.title}
//               </h3>
//               <button
//                 onClick={() => watchModule(module)}
//                 className="text-xs text-indigo-600 flex items-center gap-1"
//               >
//                 <Play size={12} /> Watch
//               </button>
//             </div>

//             {module.topics.map((topic) => (
//               <div key={topic.id}>
//                 <div className="flex items-center gap-1">
//                   <button
//                     onClick={() => expandTopic(topic.id)}
//                     className="flex-1 text-left px-3 py-2 text-sm rounded hover:bg-gray-100"
//                   >
//                     {topic.title}
//                   </button>

//                   <button
//                     onClick={() => watchTopic(module.title, topic.title)}
//                     className="text-xs text-indigo-500"
//                   >
//                     <Play size={12} />
//                   </button>

//                   {expandedTopicId === topic.id ? (
//                     <ChevronDown size={14} />
//                   ) : (
//                     <ChevronRight size={14} />
//                   )}
//                 </div>

//                 {expandedTopicId === topic.id && (
//                   <div className="ml-4 pl-2 border-l">
//                     {loadingSub ? (
//                       <span className="text-xs text-gray-400">Loading...</span>
//                     ) : (
//                       subTopics.map((s) => (
//                         <button
//                           key={s.id}
//                           onClick={() => openSubTopic(s.id)}
//                           className="block text-xs text-gray-600 py-1 hover:text-indigo-600"
//                         >
//                           <Layers size={12} className="inline mr-1" />
//                           {s.title}
//                         </button>
//                       ))
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         ))}
//       </aside>

//       {/* ================= RIGHT ================= */}
//       <main className="flex-1 overflow-y-auto p-8">
//         {/* ----------- LECTURE MODE ----------- */}
//         {lectureMode ? (
//           <div className="h-full flex flex-col">
//             <div className="h-2/5 bg-gradient-to-b from-gray-800 to-black rounded-xl flex justify-center items-center">
//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/4202/4202831.png"
//                 alt="Tutor"
//                 className={`w-36 h-36 rounded-full transition ${
//                   isSpeaking ? "scale-110" : "scale-100"
//                 }`}
//               />
//             </div>

          

// <div className="h-3/5 bg-gray-900 text-white p-6 rounded-xl mt-4 flex flex-col">

//   {/* 🔹 SCROLLABLE TEXT AREA */}
//   <div className="flex-1 overflow-y-auto pr-3 custom-scrollbar">
//     <div className="text-lg leading-relaxed whitespace-pre-line">
//       {teacherText}
//     </div>
//   </div>

//   {/* 🔹 FIXED CONTROL AREA */}
//   <div className="mt-4 flex justify-center border-t border-gray-700 pt-4">
//     {isSpeaking ? (
//       <button
//         onClick={stopLecture}
//         className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full flex gap-2 items-center"
//       >
//         <PauseCircle size={18} /> Pause
//       </button>
//     ) : (
//       <button
//         onClick={() => startLectureFlow(lectureParts.slice(currentIndex))}
//         className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full flex gap-2 items-center"
//       >
//         <Play size={18} /> Resume
//       </button>
//     )}
//   </div>
// </div>
// </div>


//         ) : loadingContent ? (
//           <div className="text-center text-gray-500">Loading...</div>
//         ) : content ? (
//           /* ================= NOTES MODE ================= */
//           <div className="max-w-4xl mx-auto space-y-8">
//             <div className="flex justify-between">
//               <h1 className="text-3xl font-bold">{content.title}</h1>
//               <button
//                 onClick={() => retry(content.id)}
//                 className="text-xs flex gap-1 text-gray-500"
//               >
//                 <RefreshCw size={14} /> Retry
//               </button>
//             </div>

//             {content.definition && (
//               <section className="bg-white p-8 rounded-xl shadow">
//                 <div className="flex items-center gap-2 text-indigo-600 font-bold mb-4">
//                   <BookOpen size={18} /> What is it?
//                 </div>
//                 <ReactMarkdown>{content.definition}</ReactMarkdown>
//               </section>
//             )}

//             {content.whyUsed && (
//               <section className="bg-blue-50 p-8 rounded-xl">
//                 <div className="flex items-center gap-2 text-blue-700 font-bold mb-4">
//                   <Lightbulb size={18} /> Why do we use it?
//                 </div>
//                 <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
//               </section>
//             )}

//             {content.explanation && (
//               <section className="bg-white p-8 rounded-xl shadow">
//                 <div className="flex items-center gap-2 text-green-600 font-bold mb-4">
//                   <FileText size={18} /> Explanation
//                 </div>
//                 <ReactMarkdown>{content.explanation}</ReactMarkdown>
//               </section>
//             )}

//             {/* ===== SAFE CODE EXAMPLE FIX ===== */}
//             {content.codeExample && (
//               <section className="bg-gray-900 text-white p-8 rounded-xl">
//                 <div className="flex items-center gap-2 text-purple-400 font-bold mb-4">
//                   <Code size={18} /> Code Example
//                 </div>

//                 {typeof content.codeExample === "string" && (
//                   <pre className="whitespace-pre-wrap text-sm">
//                     {content.codeExample}
//                   </pre>
//                 )}

//                 {typeof content.codeExample === "object" && (
//                   <>
//                     {content.codeExample.javaCode && (
//                       <pre className="whitespace-pre-wrap text-sm mb-4">
//                         {content.codeExample.javaCode}
//                       </pre>
//                     )}
//                     {content.codeExample.explanation && (
//                       <div className="text-gray-300 text-sm">
//                         {content.codeExample.explanation}
//                       </div>
//                     )}
//                   </>
//                 )}
//               </section>
//             )}

//             {content.interviewQuestions &&
//               content.interviewQuestions.length > 0 && (
//                 <section>
//                   <div className="flex items-center gap-2 text-xl font-bold mb-4">
//                     <HelpCircle size={22} /> Interview Questions
//                   </div>

//                   {content.interviewQuestions.map((q, i) => (
//                     <details
//                       key={i}
//                       className="bg-white rounded-xl shadow mb-3"
//                     >
//                       <summary className="cursor-pointer p-4 font-semibold">
//                         Q{i + 1}. {q.question}
//                       </summary>
//                       <div className="p-4 border-t bg-gray-50">
//                         <ReactMarkdown>{q.answer}</ReactMarkdown>
//                       </div>
//                     </details>
//                   ))}
//                 </section>
//               )}
//           </div>
//         ) : (
//           <div className="h-full flex items-center justify-center text-gray-400">
//             Select a topic or click Watch
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AiStudyPage;


import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  Play,
  PauseCircle,
  BookOpen,
  RefreshCw,
  FileText,
  Lightbulb,
  Code,
  HelpCircle,
} from "lucide-react";

const API_URL = "http://localhost:8080/api/ai-learning";

const AiStudyPage = () => {
  const location = useLocation();
  const { roadmap } = location.state || {};

  // ================= NOTES STATES =================
  const [content, setContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(false);

  // ================= LECTURE STATES =================
  const [lectureMode, setLectureMode] = useState(false);
  const [lectureParts, setLectureParts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [teacherText, setTeacherText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    return () => window.speechSynthesis.cancel();
  }, []);

  // ================= SPEECH =================
  const speak = (text) =>
    new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "hi-IN";
      u.rate = 0.95;

      u.onstart = () => setIsSpeaking(true);
      u.onend = () => {
        setIsSpeaking(false);
        resolve();
      };

      window.speechSynthesis.speak(u);
    });

  const playLecture = async (parts, start = 0) => {
    pausedRef.current = false;
    for (let i = start; i < parts.length; i++) {
      if (pausedRef.current) break;
      setCurrentIndex(i);
      setTeacherText(parts[i]);
      await speak(parts[i]);
      await new Promise((r) => setTimeout(r, 600));
    }
  };

  const pauseLecture = () => {
    pausedRef.current = true;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const resumeLecture = () => {
    playLecture(lectureParts, currentIndex);
  };

  // ================= WATCH =================
  const watchModule = async (module) => {
    pauseLecture();
    setLectureMode(true);
    setTeacherText("Class shuru ho rahi hai...");

    const res = await axios.post(`${API_URL}/explain-module`, {
      moduleName: module.title,
      topics: module.topics.map((t) => t.title),
    });

    const parts = res.data.split("---").map((p) => p.trim());
    setLectureParts(parts);
    playLecture(parts);
  };

  const watchTopic = async (moduleTitle, topicTitle) => {
    pauseLecture();
    setLectureMode(true);
    setTeacherText("Topic samajhte hain...");

    const res = await axios.post(`${API_URL}/explain-topic`, {
      moduleName: moduleTitle,
      topicName: topicTitle,
    });

    const parts = res.data.split("---").map((p) => p.trim());
    setLectureParts(parts);
    playLecture(parts);
  };

  // ================= TOPIC NOTES =================
  const openTopicNotes = async (topicId) => {
    pauseLecture();
    setLectureMode(false);
    setLoadingContent(true);
    setContent(null);

    const res = await axios.get(`${API_URL}/topic/${topicId}/content`);
    try {
      setContent({ ...JSON.parse(res.data.contentJson), id: topicId });
    } catch {
      setContent({ definition: res.data.contentJson, id: topicId });
    }

    setLoadingContent(false);
  };

  const retry = async (id) => {
    await axios.delete(`${API_URL}/topic/${id}/clear`);
    openTopicNotes(id);
  };

  if (!roadmap) return <div className="p-10 text-center">No Roadmap Found</div>;

  // ================= UI =================
  return (
    <div className="flex h-[calc(100vh-80px)] bg-gray-50 overflow-hidden">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-80 bg-white border-r shadow-lg overflow-y-auto p-4">
        <Link
          to="/ai-dashboard"
          className="flex items-center gap-2 text-sm text-gray-500 mb-6"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        {roadmap.modules.map((module) => (
          <div key={module.id} className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xs font-bold uppercase text-gray-400">
                {module.title}
              </h3>
              <button
                onClick={() => watchModule(module)}
                className="text-xs text-indigo-600 flex items-center gap-1"
              >
                <Play size={12} /> Watch
              </button>
            </div>

            {module.topics.map((topic) => (
              <div key={topic.id} className="flex items-center justify-between">
                <button
                  onClick={() => openTopicNotes(topic.id)}
                  className="flex-1 text-left px-3 py-2 text-sm rounded hover:bg-gray-100"
                >
                  {topic.title}
                </button>

                <button
                  onClick={() => watchTopic(module.title, topic.title)}
                  className="text-xs text-indigo-500 mr-2"
                >
                  <Play size={12} />
                </button>
              </div>
            ))}
          </div>
        ))}
      </aside>

      {/* ================= RIGHT ================= */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* ----------- LECTURE MODE ----------- */}
        {lectureMode ? (
          <div className="h-full flex flex-col">
            <div className="h-2/5 bg-gradient-to-b from-gray-800 to-black rounded-xl flex justify-center items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4202/4202831.png"
                alt="Tutor"
                className={`w-36 h-36 rounded-full transition ${
                  isSpeaking ? "scale-110" : "scale-100"
                }`}
              />
            </div>

            <div className="h-3/5 bg-gray-900 text-white p-6 rounded-xl mt-4 flex flex-col">
              <div className="flex-1 overflow-y-auto pr-3">
                <div className="text-lg leading-relaxed whitespace-pre-line">
                  {teacherText}
                </div>
              </div>

              <div className="mt-4 flex justify-center border-t border-gray-700 pt-4">
                {isSpeaking ? (
                  <button
                    onClick={pauseLecture}
                    className="bg-red-600 px-6 py-3 rounded-full flex gap-2"
                  >
                    <PauseCircle size={18} /> Pause
                  </button>
                ) : (
                  <button
                    onClick={resumeLecture}
                    className="bg-green-600 px-6 py-3 rounded-full flex gap-2"
                  >
                    <Play size={18} /> Resume
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : loadingContent ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : content ? (
          /* ================= NOTES MODE ================= */
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between">
              <h1 className="text-3xl font-bold">{content.title}</h1>
              <button
                onClick={() => retry(content.id)}
                className="text-xs flex gap-1 text-gray-500"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>

            {content.definition && (
              <section className="bg-white p-8 rounded-xl shadow">
                <BookOpen size={18} />{" "}
                <ReactMarkdown>{content.definition}</ReactMarkdown>
              </section>
            )}

            {content.whyUsed && (
              <section className="bg-blue-50 p-8 rounded-xl">
                <Lightbulb size={18} />{" "}
                <ReactMarkdown>{content.whyUsed}</ReactMarkdown>
              </section>
            )}

            {content.explanation && (
              <section className="bg-white p-8 rounded-xl shadow">
                <FileText size={18} />{" "}
                <ReactMarkdown>{content.explanation}</ReactMarkdown>
              </section>
            )}

            {content.codeExample && (
              <section className="bg-gray-900 text-white p-8 rounded-xl">
                <Code size={18} />{" "}
                <pre className="whitespace-pre-wrap text-sm">
                  {typeof content.codeExample === "string"
                    ? content.codeExample
                    : content.codeExample.javaCode}
                </pre>
              </section>
            )}

            {content.interviewQuestions?.length > 0 && (
              <section>
                <HelpCircle size={22} /> Interview Questions
                {content.interviewQuestions.map((q, i) => (
                  <details key={i} className="bg-white rounded-xl shadow mt-3">
                    <summary className="cursor-pointer p-4 font-semibold">
                      Q{i + 1}. {q.question}
                    </summary>
                    <div className="p-4 border-t bg-gray-50">
                      <ReactMarkdown>{q.answer}</ReactMarkdown>
                    </div>
                  </details>
                ))}
              </section>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            Select a topic or click Watch
          </div>
        )}
      </main>
    </div>
  );
};

export default AiStudyPage;
