import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ChevronLeft, 
  FileText, 
  Pill, 
  GraduationCap, 
  Beaker, 
  UserRound, 
  GitGraph, 
  Info, 
  BookOpen, 
  Briefcase,
  Stethoscope
} from 'lucide-react';

// Components
import CarePlanGenerator from './components/CarePlanGenerator';
import DrugCards from './components/DrugCards';
import NCLEXPrep from './components/NCLEXPrep';
import LabValues from './components/LabValues';
import Scenarios from './components/Scenarios';
import ConceptMapGenerator from './components/ConceptMapGenerator';
import AboutModule from './components/AboutModule';
import ClinicalSkills from './components/ClinicalSkills';
import CareerPrep from './components/CareerPrep';

type ModuleType = 
  | 'home' 
  | 'care-plan' 
  | 'drug-cards' 
  | 'nclex' 
  | 'labs' 
  | 'scenarios' 
  | 'concept-map' 
  | 'about' 
  | 'skills' 
  | 'career';

interface ModuleConfig {
  id: ModuleType;
  title: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}

const modules: ModuleConfig[] = [
  { 
    id: 'care-plan', 
    title: 'Care Plan Generator', 
    icon: <FileText className="w-8 h-8" />, 
    color: 'from-teal-400 to-teal-600 text-white',
    description: 'Create nursing care plans quickly'
  },
  { 
    id: 'drug-cards', 
    title: 'Drug Cards', 
    icon: <Pill className="w-8 h-8" />, 
    color: 'from-emerald-400 to-emerald-600 text-white',
    description: 'Fast medication review'
  },
  { 
    id: 'nclex', 
    title: 'NCLEX Prep', 
    icon: <GraduationCap className="w-8 h-8" />, 
    color: 'from-cyan-400 to-cyan-600 text-white',
    description: 'NCLEX-style practice questions'
  },
  { 
    id: 'labs', 
    title: 'Lab Values', 
    icon: <Beaker className="w-8 h-8" />, 
    color: 'from-rose-400 to-rose-600 text-white',
    description: 'Reference guides & essentials'
  },
  { 
    id: 'scenarios', 
    title: 'Scenarios', 
    icon: <UserRound className="w-8 h-8" />, 
    color: 'from-amber-400 to-amber-600 text-white',
    description: 'Scenario-based learning'
  },
  { 
    id: 'concept-map', 
    title: 'Concept Map Generator', 
    icon: <GitGraph className="w-8 h-8" />, 
    color: 'from-purple-400 to-purple-600 text-white',
    description: 'Visualize nursing concepts'
  },
  { 
    id: 'skills', 
    title: 'Clinical Skills', 
    icon: <BookOpen className="w-8 h-8" />, 
    color: 'from-sky-400 to-sky-600 text-white',
    description: 'Quick-reference guides'
  },
  { 
    id: 'career', 
    title: 'Career Prep', 
    icon: <Briefcase className="w-8 h-8" />, 
    color: 'from-slate-400 to-slate-600 text-white',
    description: 'Resumes & interview tips'
  },
  { 
    id: 'about', 
    title: 'About', 
    icon: <Info className="w-8 h-8" />, 
    color: 'from-teal-700 to-teal-900 text-white',
    description: 'App info & policies'
  },
];

export default function App() {
  const [currentModule, setCurrentModule] = useState<ModuleType>('home');
  const [history, setHistory] = useState<ModuleType[]>([]);

  const navigateTo = (module: ModuleType) => {
    setHistory(prev => [...prev, currentModule]);
    setCurrentModule(module);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(prevHistory => prevHistory.slice(0, -1));
      setCurrentModule(prev);
    } else {
      setCurrentModule('home');
    }
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setHistory([]);
    setCurrentModule('home');
    window.scrollTo(0, 0);
  };

  const renderModule = () => {
    switch (currentModule) {
      case 'care-plan': return <CarePlanGenerator />;
      case 'drug-cards': return <DrugCards />;
      case 'nclex': return <NCLEXPrep />;
      case 'labs': return <LabValues />;
      case 'scenarios': return <Scenarios />;
      case 'concept-map': return <ConceptMapGenerator />;
      case 'about': return <AboutModule />;
      case 'skills': return <ClinicalSkills />;
      case 'career': return <CareerPrep />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#E0F2F2] font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm px-4 py-5">
        <div className="flex items-center gap-4">
          {currentModule !== 'home' && (
            <button 
              onClick={goBack}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors shrink-0"
              aria-label="Go back"
            >
              <ChevronLeft className="w-6 h-6 text-[#00897B]" />
            </button>
          )}
          <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={goHome}>
            <img 
              src="/nursereadylogo.png" 
              alt="Nurse Ready Logo" 
              className="w-16 h-16 object-contain shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                const parent = (e.target as HTMLImageElement).parentElement;
                if (parent) {
                  const icon = document.createElement('div');
                  icon.className = "w-14 h-14 bg-[#00897B] rounded-2xl flex items-center justify-center shadow-sm shrink-0";
                  icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1a.3.3 0 1 0 .2-.3Z"/><path d="M10 22v-2"/><path d="M7 11v1a5 5 0 0 0 10 0v-1"/><path d="M2 4h20"/><path d="M21 11V4"/><path d="M3 11V4"/><path d="M12 11v1"/><path d="M12 2v2"/><path d="M16 22v-2"/><path d="M20 22v-2"/><path d="M4 22v-2"/><path d="M8 22v-2"/><path d="M12 22v-2"/></svg>';
                  parent.prepend(icon);
                }
              }}
            />
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold tracking-tight leading-none">
                <span className="text-[#00897B]">Nurse</span> <span className="text-slate-900">Ready</span>
              </h1>
              <p className="text-slate-500 text-xs font-medium mt-1">Study smarter. Work faster. Be Nurse Ready.</p>
            </div>
          </div>
          <button 
            onClick={goHome}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors shrink-0"
            aria-label="Home"
          >
            <Home className="w-6 h-6 text-[#00897B]" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pt-6">
        <AnimatePresence mode="wait">
          {currentModule === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2 hidden">
                <h2 className="text-2xl font-bold text-slate-800">Welcome back</h2>
                <p className="text-slate-500 text-sm">Study smarter. Work faster. Be Nurse Ready.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {modules.map((module) => (
                  <button
                    key={module.id}
                    onClick={() => navigateTo(module.id)}
                    className="bg-white p-6 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center gap-4 transition-all hover:shadow-xl active:scale-[0.98] group relative overflow-hidden"
                  >
                    <div className={`w-20 h-20 bg-gradient-to-br ${module.color} rounded-3xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg ring-4 ring-white/50`}>
                      {module.icon}
                    </div>
                    <div className="space-y-1 relative z-10">
                      <h3 className="font-bold text-slate-800 text-sm group-hover:text-[#00897B] transition-colors">{module.title}</h3>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-gradient-to-br from-[#00897B] to-[#00695C] rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-teal-200" />
                    <span className="text-xs font-bold uppercase tracking-widest text-teal-100">Daily Tip</span>
                  </div>
                  <p className="text-lg font-medium leading-snug">
                    "The most important thing is to never stop questioning. Curiosity has its own reason for existing."
                  </p>
                  <p className="text-sm text-teal-100 opacity-80">— Clinical Excellence</p>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="module"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {renderModule()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
