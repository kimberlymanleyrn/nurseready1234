import React, { useState } from 'react';
import { generateDrugCard } from '../services/gemini';
import Markdown from 'react-markdown';
import { Loader2, Pill, Search } from 'lucide-react';

const DrugCards: React.FC = () => {
  const [medication, setMedication] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!medication) return;
    setLoading(true);
    try {
      const card = await generateDrugCard(medication);
      setResult(card || '');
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
          <Pill className="w-6 h-6" />
          <h2 className="text-xl font-bold">Drug Cards</h2>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={medication}
            onChange={(e) => setMedication(e.target.value)}
            placeholder="Enter medication name..."
            className="flex-1 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !medication}
            className="bg-[#00897B] text-white px-6 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#00695C] transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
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

export default DrugCards;
