
import React from 'react';
import Hero from './components/Hero';
import LeadForm from './components/LeadForm';
import Resources from './components/Resources';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Simple Header */}
      <nav className="bg-white border-b border-slate-200 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-700 rounded flex items-center justify-center font-bold text-white text-sm">P</div>
            <span className="font-bold text-slate-800 tracking-tight">Pankaj Shelgaonkar</span>
          </div>
          <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded">Akola Mentorship</span>
        </div>
      </nav>

      <main className="flex-1">
        <div className="max-w-xl mx-auto px-4 py-8 md:py-12 space-y-12">
          {/* Section 1: Hero & Form (The primary focus) */}
          <div className="space-y-8">
            <Hero />
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
              <div className="p-6 md:p-8">
                <LeadForm />
              </div>
            </div>
          </div>

          {/* Section 2: Resources (The secondary focus) */}
          <div className="pt-4 pb-12">
            <Resources />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
