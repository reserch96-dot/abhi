
import React from 'react';
import { ResourceItem } from '../types';

const Resources: React.FC = () => {
  const resources: ResourceItem[] = [
    {
      id: 'whatsapp-group',
      title: 'Join Free Demo Batch',
      buttonText: 'WhatsApp Group',
      icon: '💬',
      link: '#',
      colorClass: 'bg-green-600 hover:bg-green-700'
    },
    {
      id: 'telegram',
      title: 'Get Free Intraday Levels',
      buttonText: 'Telegram Channel',
      icon: '✈️',
      link: '#',
      colorClass: 'bg-sky-500 hover:bg-sky-600'
    },
    {
      id: 'whatsapp-chat',
      title: 'Direct Query',
      buttonText: 'Chat on WhatsApp',
      icon: '📱',
      link: '#',
      colorClass: 'bg-slate-800 hover:bg-slate-900'
    },
    {
      id: 'instagram',
      title: 'Follow for Market Updates',
      buttonText: 'Instagram Page',
      icon: '📸',
      link: '#',
      colorClass: 'bg-pink-600 hover:bg-pink-700'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800">Join Our Free Resources</h2>
        <div className="w-12 h-1 bg-blue-700 mx-auto mt-2 rounded-full"></div>
      </div>

      <div className="grid gap-3">
        {resources.map((item) => (
          <a 
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-between p-4 rounded-xl text-white font-bold transition-all transform active:scale-[0.98] ${item.colorClass}`}
          >
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase opacity-80 tracking-tighter mb-0.5">{item.title}</span>
              <span className="text-sm">{item.buttonText}</span>
            </div>
            <span className="text-xl">{item.icon}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Resources;
