import React from 'react';

const AboutModule: React.FC = () => {
  const links = [
    {
      title: 'Terms of Use',
      description: 'Guidelines for using NurseReady in your practice.',
      url: 'https://sites.google.com/view/nurse-ready/home/terms-of-use?authuser=5',
      icon: '📜'
    },
    {
      title: 'Privacy Policy',
      description: 'How we handle and protect your clinical data.',
      url: 'https://sites.google.com/view/nurse-ready/home/privacy-policy?authuser=5',
      icon: '🛡️'
    },
    {
      title: 'Frequently Asked Questions',
      description: 'Answers to common questions about our AI tools.',
      url: 'https://sites.google.com/view/nurse-ready/home/frequently-asked-questions?authuser=5',
      icon: '❓'
    },
    {
      title: 'Refund Policy',
      description: 'Information regarding subscriptions and payments.',
      url: 'https://sites.google.com/view/nurse-ready/home/refund-policy?authuser=5',
      icon: '💰'
    }
  ];

  return (
    <div className="space-y-10 animate-fadeIn py-4">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-50 text-[#00897B] rounded-3xl text-4xl shadow-sm mb-1">
          👩‍⚕️
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
          NurseReady
        </h2>
        <p className="text-slate-600 max-w-xs mx-auto font-bold text-xs uppercase tracking-widest">
          Created by a Nurse.
        </p>
      </header>

      <div className="space-y-4">
        {links.map((link) => (
          <a
            key={link.title}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-4 active:scale-[0.98] transition-all group hover:shadow-md"
          >
            <div className="text-2xl bg-teal-50 w-12 h-12 flex items-center justify-center rounded-xl shrink-0">
              {link.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-slate-800 mb-0.5">
                {link.title}
              </h3>
              <p className="text-slate-500 text-[10px] leading-relaxed">
                {link.description}
              </p>
            </div>
            <div className="text-[#00897B] opacity-40 group-active:opacity-100 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </a>
        ))}
      </div>

      <section className="bg-gradient-to-br from-[#00897B] to-[#00695C] rounded-[24px] p-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 p-6 opacity-[0.05] pointer-events-none select-none">
          <span className="text-8xl font-black leading-none uppercase">Safe</span>
        </div>
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-4">Professional Standards</h3>
          <p className="text-blue-100 text-sm leading-relaxed mb-6">
            NurseReady bridges the gap between classroom theory and clinical reality. We prioritize evidence-based AI generation.
          </p>
          <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-lg">✓</div>
            <div>
              <p className="font-bold text-slate-100 uppercase text-[9px] tracking-widest">Educator Verified</p>
              <p className="text-blue-100 text-[10px]">Aligns with clinical frameworks.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutModule;
