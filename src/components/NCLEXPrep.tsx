import React, { useState } from 'react';
import { generateNCLEXQuestion } from '../services/gemini';
import { Loader2, GraduationCap, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  rationale: string;
}

const NCLEXPrep: React.FC = () => {
  const [topic, setTopic] = useState('Fundamentals');
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showRationale, setShowRationale] = useState(false);
  const [loading, setLoading] = useState(false);

  const topics = ['Fundamentals', 'Medical-Surgical', 'Pediatrics', 'Maternity', 'Psychiatric', 'Pharmacology'];

  const handleGenerate = async (selectedTopic = topic) => {
    setLoading(true);
    setQuestion(null);
    setSelectedOption(null);
    setShowRationale(false);
    try {
      const q = await generateNCLEXQuestion(selectedTopic);
      setQuestion(q);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setShowRationale(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-6 text-[#00897B]">
          <GraduationCap className="w-6 h-6" />
          <h2 className="text-xl font-bold">NCLEX Prep</h2>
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

        {!question && !loading && (
          <div className="text-center py-12">
            <button
              onClick={() => handleGenerate()}
              className="bg-[#00897B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#00695C] transition-all"
            >
              Start Practice
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="w-10 h-10 text-[#00897B] animate-spin" />
            <p className="text-slate-500 font-medium">Generating NCLEX-style question...</p>
          </div>
        )}

        {question && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-slate-800 font-medium leading-relaxed">{question.question}</p>
            </div>

            <div className="grid gap-3">
              {question.options.map((option) => {
                const isCorrect = option === question.correctAnswer;
                const isSelected = option === selectedOption;
                
                let buttonClass = "w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between group ";
                if (!selectedOption) {
                  buttonClass += "border-slate-200 hover:border-teal-500 hover:bg-teal-50";
                } else if (isCorrect) {
                  buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-800";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "border-rose-500 bg-rose-50 text-rose-800";
                } else {
                  buttonClass += "border-slate-100 opacity-50";
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    disabled={!!selectedOption}
                    className={buttonClass}
                  >
                    <span className="font-medium">{option}</span>
                    {selectedOption && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                    {selectedOption && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            {showRationale && (
              <div className="p-6 bg-teal-50 rounded-2xl border border-teal-100 animate-slideUp">
                <h4 className="text-sm font-bold text-teal-800 mb-2 uppercase tracking-wider">Rationale</h4>
                <p className="text-teal-900 text-sm leading-relaxed">{question.rationale}</p>
                <button
                  onClick={() => handleGenerate()}
                  className="mt-6 w-full bg-white text-[#00897B] py-3 rounded-xl font-bold border border-teal-200 hover:bg-teal-100 transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Next Question
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NCLEXPrep;
