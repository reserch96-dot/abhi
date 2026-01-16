
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="text-center space-y-4">
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
        Stock Market Mentorship <br/> 
        <span className="text-blue-700">Akola</span>
      </h1>
      <p className="text-lg text-slate-600 font-medium">
        Expert Guidance by Pankaj Shelgaonkar. <br/>
        <span className="text-slate-500 text-base font-normal">Fill the form below to get a direct callback.</span>
      </p>
      <div className="flex justify-center items-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        <span className="flex items-center gap-1">
          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
          </svg>
          Trust
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
          </svg>
          Results
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
          </svg>
          Guidance
        </span>
      </div>
    </header>
  );
};

export default Hero;
