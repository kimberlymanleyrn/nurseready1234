import React from 'react';
import { BookOpen, CheckCircle, ShieldAlert, HeartPulse } from 'lucide-react';

const ClinicalSkills: React.FC = () => {
  const skills = [
    {
      title: 'Physical Assessment',
      icon: <HeartPulse className="w-5 h-5" />,
      steps: ['Inspection', 'Palpation', 'Percussion', 'Auscultation']
    },
    {
      title: 'Medication Administration',
      icon: <CheckCircle className="w-5 h-5" />,
      steps: ['Right Patient', 'Right Drug', 'Right Dose', 'Right Route', 'Right Time', 'Right Documentation']
    },
    {
      title: 'Wound Care',
      icon: <ShieldAlert className="w-5 h-5" />,
      steps: ['Hand Hygiene', 'Assess Wound', 'Cleanse Wound', 'Apply Dressing', 'Document']
    },
    {
      title: 'Documentation (ISBAR)',
      icon: <BookOpen className="w-5 h-5" />,
      steps: ['Introduction', 'Situation', 'Background', 'Assessment', 'Recommendation']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-6 text-[#00897B]">
          <BookOpen className="w-6 h-6" />
          <h2 className="text-xl font-bold">Clinical Skills Guide</h2>
        </div>

        <div className="grid gap-4">
          {skills.map((skill) => (
            <div key={skill.title} className="p-5 bg-teal-50/50 rounded-2xl border border-teal-100">
              <div className="flex items-center gap-3 mb-3 text-slate-800 font-bold">
                <span className="text-[#00897B]">{skill.icon}</span>
                <h3 className="text-sm uppercase tracking-wider">{skill.title}</h3>
              </div>
              <ul className="grid gap-2">
                {skill.steps.map((step, idx) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-5 h-5 flex items-center justify-center bg-white rounded-full text-[10px] font-bold text-[#00897B] shadow-sm shrink-0">
                      {idx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClinicalSkills;
