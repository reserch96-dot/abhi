
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an AI assistant for Pankaj Shelgaonkar's Stock Market Academy in Akola. 
                  A potential student is asking: "${input}". 
                  Provide a concise, encouraging, and professional answer that highlights why learning from a mentor like Pankaj in Akola is beneficial. 
                  Mention things like practical live sessions and hand-holding support. Keep it under 100 words.`,
        config: {
          temperature: 0.7,
        }
      });
      setResponse(result.text || "I'm having trouble connecting right now, but Pankaj sir's team can help you personally if you register above!");
    } catch (err) {
      setResponse("Our AI is taking a rest. Why not join our WhatsApp group for direct answers from Pankaj sir?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAskAI} className="flex gap-2">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Can I trade with just ₹10,000?"
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
        />
        <button 
          type="submit"
          disabled={loading}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {loading ? 'Thinking...' : 'Ask'}
        </button>
      </form>
      
      {response && (
        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 animate-in slide-in-from-top-2 duration-300">
          <p className="text-slate-300 text-sm leading-relaxed">{response}</p>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
