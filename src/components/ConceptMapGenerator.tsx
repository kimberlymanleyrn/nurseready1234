import React, { useState } from 'react';
import { generateConceptMap } from '../services/gemini';
import Markdown from 'react-markdown';
import { Loader2, GitGraph, Search } from 'lucide-react';

const ConceptMapGenerator: React.FC = () => {
  const [condition, setCondition] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!condition) return;
    setLoading(true);
    try {
      const map = await generateConceptMap(condition);
      setResult(map || '');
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
          <GitGraph className="w-6 h-6" />
          <h2 className="text-xl font-bold">Concept Map Generator</h2>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            placeholder="Enter disease or condition..."
            className="flex-1 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !condition}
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

export default ConceptMapGenerator;
