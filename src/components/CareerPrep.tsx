import React, { useState } from 'react';
import { generateCareerAdvice } from '../services/gemini';
import Markdown from 'react-markdown';
import { Loader2, Briefcase, Sparkles } from 'lucide-react';

const CareerPrep: React.FC = () => {
  const [topic, setTopic] = useState('Resume Tips');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const topics = ['Resume Tips', 'Interview Prep', 'New Grad Advice', 'Specialty Selection', 'Burnout Prevention'];

  const handleGenerate = async (t = topic) => {
    setLoading(true);
    try {
      const advice = await generateCareerAdvice(t);
      setResult(advice || '');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-6 text-[#00897B]">
          <Briefcase className="w-6 h-6" />
          <h2 className="text-xl font-bold">Career Prep</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTopic(t);
                handleGenerate(t);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                topic === t ? 'bg-[#00897B] text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {!result && !loading && (
          <div className="text-center py-12">
            <button
              onClick={() => handleGenerate()}
              className="bg-[#00897B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#00695C] transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Sparkles className="w-5 h-5" />
              Get Career Advice
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="w-10 h-10 text-[#00897B] animate-spin" />
            <p className="text-slate-500 font-medium">Consulting career experts...</p>
          </div>
        )}

        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-sm prose prose-slate max-w-none animate-fadeIn">
            <Markdown>{result}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPrep;
