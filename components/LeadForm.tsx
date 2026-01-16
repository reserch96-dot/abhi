
import React, { useState } from 'react';
import { LeadFormData } from '../types';

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    phoneNumber: '',
    interest: 'Trading'
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API lead capture
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="text-center py-6 animate-in fade-in duration-500">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h3>
        <p className="text-slate-600">We have received your details. Pankaj sir's team will call you back shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-blue-700 text-sm font-bold hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1 tracking-wider">Full Name</label>
          <input 
            required
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-400"
            placeholder="e.g. Rahul Patil"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1 tracking-wider">Mobile Number</label>
          <input 
            required
            type="tel"
            pattern="[0-9]{10}"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-400"
            placeholder="10-digit number"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1 tracking-wider">Interest</label>
          <select 
            value={formData.interest}
            onChange={(e) => setFormData({...formData, interest: e.target.value})}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="Mentorship">Premium Mentorship</option>
            <option value="Trading">Trading Strategies</option>
            <option value="Beginner">Beginner Guidance</option>
          </select>
        </div>
      </div>

      <button 
        disabled={loading}
        type="submit"
        className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-700/20 flex items-center justify-center transition-all disabled:opacity-50 text-lg active:scale-95"
      >
        {loading ? (
          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          "Get Call Back"
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        Your information is 100% secure
      </div>
    </form>
  );
};

export default LeadForm;
