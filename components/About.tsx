
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://picsum.photos/seed/pankaj/800/1000" 
                alt="Pankaj Shelgaonkar" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Experience Card */}
            <div className="absolute -bottom-6 -right-6 bg-emerald-500 p-6 rounded-2xl shadow-xl text-slate-950">
              <p className="text-4xl font-black">10+</p>
              <p className="font-bold text-sm">Years of Trading Experience</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Meet Your Mentor <br />
              <span className="text-emerald-400">Pankaj Shelgaonkar</span>
            </h2>
            <p className="text-lg text-slate-400">
              A professional trader and dedicated educator based in Akola. Pankaj's mission is to simplify the stock market for the common person. He has helped over 2,500 students navigate the complexities of financial markets.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                <p className="text-emerald-400 font-bold text-2xl">2500+</p>
                <p className="text-slate-500 text-sm">Students Trained</p>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-800">
                <p className="text-emerald-400 font-bold text-2xl">Akola</p>
                <p className="text-slate-500 text-sm">Main Campus</p>
              </div>
            </div>
            <p className="text-slate-400 italic">
              "The goal isn't more money. The goal is living your life on your terms. Trading is just a vehicle to get there."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
