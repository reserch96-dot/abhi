
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-slate-50 border-t border-slate-200">
      <div className="max-w-xl mx-auto px-4 text-center space-y-4">
        <p className="text-[11px] text-slate-400 leading-relaxed font-medium uppercase tracking-tight">
          Disclaimer: Stock market investments are subject to market risks. Past performance is not indicative of future results. Please consult your financial advisor before investing.
        </p>
        <div className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} Pankaj Shelgaonkar • Akola, MS
        </div>
      </div>
    </footer>
  );
};

export default Footer;
