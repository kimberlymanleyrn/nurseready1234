import React, { useState } from 'react';
import { generateCarePlan } from '../services/gemini';
import Markdown from 'react-markdown';
import { Loader2, FileText, Send } from 'lucide-react';

const CarePlanGenerator: React.FC = () => {
  const [diagnosis, setDiagnosis] = useState('');
  const [patientInfo, setPatientInfo] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!diagnosis) return;
    setLoading(true);
    try {
      const plan = await generateCarePlan(diagnosis, patientInfo);
      setResult(plan || '');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-4 text-[#00897B]">
          <FileText className="w-6 h-6" />
          <h2 className="text-xl font-bold">Care Plan Generator</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Nursing Diagnosis / Medical Condition</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g., Heart Failure, Impaired Gas Exchange"
              className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Patient Context (Optional)</label>
            <textarea
              value={patientInfo}
              onChange={(e) => setPatientInfo(e.target.value)}
              placeholder="e.g., 72yo male, history of HTN, presenting with SOB"
              className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all h-24"
            />
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !diagnosis}
            className="w-full bg-[#00897B] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#00695C] transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            Generate Care Plan
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl shadow-sm prose prose-slate max-w-none">
          <Markdown>{result}</Markdown>
        </div>
      )}
    </div>
  );
};

export default CarePlanGenerator;
