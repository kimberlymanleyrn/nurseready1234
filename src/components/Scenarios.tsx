import React, { useState } from 'react';
import { generateScenario } from '../services/gemini';
import Markdown from 'react-markdown';
import { Loader2, UserRound, Play } from 'lucide-react';

const Scenarios: React.FC = () => {
  const [specialty, setSpecialty] = useState('Medical-Surgical');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const specialties = ['Medical-Surgical', 'ICU', 'ER', 'Pediatrics', 'Labor & Delivery', 'Psychiatry'];

  const handleGenerate = async (s = specialty) => {
    setLoading(true);
    try {
      const scenario = await generateScenario(s);
      setResult(scenario || '');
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
          <UserRound className="w-6 h-6" />
          <h2 className="text-xl font-bold">Clinical Scenarios</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {specialties.map((s) => (
            <button
              key={s}
              onClick={() => {
                setSpecialty(s);
                handleGenerate(s);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                specialty === s ? 'bg-[#00897B] text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {!result && !loading && (
          <div className="text-center py-12">
            <button
              onClick={() => handleGenerate()}
              className="bg-[#00897B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#00695C] transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Play className="w-5 h-5" />
              Start Scenario
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="w-10 h-10 text-[#00897B] animate-spin" />
            <p className="text-slate-500 font-medium">Preparing clinical case...</p>
          </div>
        )}

        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-sm prose prose-slate max-w-none animate-fadeIn">
            <Markdown>{result}</Markdown>
            <button
              onClick={() => handleGenerate()}
              className="mt-8 w-full bg-teal-50 text-[#00897B] py-3 rounded-xl font-bold border border-teal-200 hover:bg-teal-100 transition-all"
            >
              New Scenario
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scenarios;
