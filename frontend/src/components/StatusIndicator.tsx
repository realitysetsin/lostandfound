import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity } from 'lucide-react';

const StatusIndicator = () => {
  const [backendUp, setBackendUp] = useState<boolean | null>(null);
  const [aiUp, setAiUp] = useState<boolean | null>(null);

  const checkHealth = async () => {
    // Check Backend
    try {
      const res = await axios.get('http://127.0.0.1:3001/health', { timeout: 2000 });
      setBackendUp(res.status === 200);
    } catch {
      setBackendUp(false);
    }

    // Check AI Service
    try {
      const res = await axios.get('http://127.0.0.1:8000/health', { timeout: 2000 });
      setAiUp(res.status === 200);
    } catch {
      setAiUp(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-4 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100">
      <div className="flex items-center gap-2 mr-1">
        <Activity size={14} className="text-gray-400" />
      </div>
      
      {/* Backend Status */}
      <div className="flex items-center gap-1.5 group relative cursor-help">
        <div className={`w-2 h-2 rounded-full ${backendUp ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Backend</span>
        <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap">
          {backendUp ? 'Operational' : 'Unreachable'}
        </div>
      </div>

      <div className="w-[1px] h-3 bg-gray-200" />

      {/* AI Status */}
      <div className="flex items-center gap-1.5 group relative cursor-help">
        <div className={`w-2 h-2 rounded-full ${aiUp ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">AI Core</span>
        <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap">
          {aiUp ? 'Operational' : 'Offline / Loading'}
        </div>
      </div>
    </div>
  );
};

export default StatusIndicator;
