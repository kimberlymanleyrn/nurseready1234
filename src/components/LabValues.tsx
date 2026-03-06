import React from 'react';
import { Beaker, Thermometer, Droplets, Activity } from 'lucide-react';

const LabValues: React.FC = () => {
  const labCategories = [
    {
      title: 'Electrolytes',
      icon: <Droplets className="w-5 h-5" />,
      values: [
        { name: 'Sodium (Na+)', range: '135 - 145 mEq/L' },
        { name: 'Potassium (K+)', range: '3.5 - 5.0 mEq/L' },
        { name: 'Calcium (Ca2+)', range: '8.5 - 10.5 mg/dL' },
        { name: 'Magnesium (Mg2+)', range: '1.5 - 2.5 mEq/L' },
        { name: 'Chloride (Cl-)', range: '95 - 105 mEq/L' },
      ]
    },
    {
      title: 'Hematology',
      icon: <Activity className="w-5 h-5" />,
      values: [
        { name: 'WBC', range: '5,000 - 10,000 /mm³' },
        { name: 'RBC (Male)', range: '4.7 - 6.1 million/mm³' },
        { name: 'RBC (Female)', range: '4.2 - 5.4 million/mm³' },
        { name: 'Hemoglobin (Male)', range: '14 - 18 g/dL' },
        { name: 'Hemoglobin (Female)', range: '12 - 16 g/dL' },
        { name: 'Hematocrit (Male)', range: '42% - 52%' },
        { name: 'Hematocrit (Female)', range: '37% - 47%' },
        { name: 'Platelets', range: '150,000 - 400,000 /mm³' },
      ]
    },
    {
      title: 'Coagulation',
      icon: <Thermometer className="w-5 h-5" />,
      values: [
        { name: 'PT', range: '11 - 12.5 seconds' },
        { name: 'aPTT', range: '30 - 40 seconds' },
        { name: 'INR (Normal)', range: '0.8 - 1.1' },
        { name: 'INR (Therapeutic)', range: '2.0 - 3.0' },
      ]
    },
    {
      title: 'Renal & Metabolic',
      icon: <Beaker className="w-5 h-5" />,
      values: [
        { name: 'BUN', range: '10 - 20 mg/dL' },
        { name: 'Creatinine', range: '0.6 - 1.2 mg/dL' },
        { name: 'Glucose (Fasting)', range: '70 - 105 mg/dL' },
        { name: 'HbA1c', range: '< 7%' },
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-6 text-[#00897B]">
          <Beaker className="w-6 h-6" />
          <h2 className="text-xl font-bold">Lab Values Reference</h2>
        </div>

        <div className="grid gap-6">
          {labCategories.map((category) => (
            <div key={category.title} className="space-y-3">
              <div className="flex items-center gap-2 text-slate-800 font-bold border-b border-slate-100 pb-2">
                <span className="text-[#00897B]">{category.icon}</span>
                <h3 className="text-sm uppercase tracking-wider">{category.title}</h3>
              </div>
              <div className="grid gap-2">
                {category.values.map((val) => (
                  <div key={val.name} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl hover:bg-teal-50 transition-colors">
                    <span className="text-sm font-medium text-slate-700">{val.name}</span>
                    <span className="text-sm font-bold text-[#00897B]">{val.range}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LabValues;
