import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const CompanyInterviewPrep = () => {
  const { id } = useParams(); // Domain ID
  const [questions, setQuestions] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [loading, setLoading] = useState(true);

  // 1. Data Fetching
  useEffect(() => {
    // API call karke us Domain ke saare questions le aao
    // Note: Backend me endpoint hona chahiye jo Domain ID se saare questions de
    axios.get(`http://localhost:8080/api/domain-interview/get-by-id/${id}`)
      .then(res => {
        // Maan lete hain response me questions ki list hai
        setQuestions(res.data.questions || []); 
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, [id]);

  // 2. Extract Unique Companies for Tabs
  const companies = ["All", ...new Set(questions.flatMap(q => q.askedByCompanies || []))];

  // 3. Filter Questions based on Tab Selection
  const filteredQuestions = selectedCompany === "All" 
    ? questions 
    : questions.filter(q => q.askedByCompanies?.includes(selectedCompany));

  if (loading) return <div className="p-10">Loading Interview Data...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto h-full overflow-y-auto">
      
      <h1 className="text-3xl font-bold text-gray-800 mb-2">💼 Interview Preparation</h1>
      <p className="text-gray-500 mb-8">Filter questions by top companies.</p>

      {/* --- COMPANY TABS --- */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {companies.map((company, index) => (
          <button
            key={index}
            onClick={() => setSelectedCompany(company)}
            className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              selectedCompany === company
                ? "bg-purple-600 text-white shadow-lg"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {company === "All" ? "🌍 All Companies" : `🏢 ${company}`}
          </button>
        ))}
      </div>

      {/* --- QUESTIONS LIST --- */}
      <div className="space-y-6">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((q, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-800">Q. {q.question}</h3>
                <span className={`px-2 py-1 text-xs rounded font-bold ${
                  q.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
                  {q.difficulty}
                </span>
              </div>
              
              <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-100">
                {q.answer}
              </p>

              {/* Tags at bottom */}
              <div className="mt-4 flex gap-2">
                {q.askedByCompanies?.map(c => (
                  <span key={c} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">
            No questions found for {selectedCompany}.
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyInterviewPrep;