import React, { useState } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { useSound } from '../hooks/useSound';

export const ContactView: React.FC = () => {
  const { playKeyClick, playEnterClick, playSuccess } = useSound();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) return;

    playEnterClick();
    setState('sending');
    setLogs(['CONNECTING SECURE UPLINK...', 'ESTABLISHING SSL SHA-256 ENCRYPTION TUNNEL...']);

    const steps = [
      'RESOLVING MAIL ROUTING DESTINATION...',
      'ENCRYPTING DATA PACKET ENVELOPE...',
      'DISPATCHING LOG DATA TO patelrajdeep537@gmail.com...',
      'VERIFYING CHECKSUM HASH...',
      'TRANSMISSION COMPLETED SUCCESSFUL.',
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        playKeyClick();
        setLogs((prev) => [...prev, step]);
        if (idx === steps.length - 1) {
          playSuccess();
          setState('sent');
          setName('');
          setEmail('');
          setMsg('');
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <div className="w-full h-full relative z-10 text-left max-w-2xl mx-auto pt-6 pb-12 select-text font-sans">
      <div className="hud-grid"></div>
      
      <div className="space-y-6 mb-8">
        <h2 
          className="text-2xl font-extrabold text-white tracking-[0.25em] uppercase border-b border-white/5 pb-3"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Let's Connect
        </h2>
        <p className="text-xs sm:text-sm text-[#8c8c8c] font-light leading-relaxed">
          Do you have a web dashboard to build, an AI pipeline to orchestrate, or an automation loop to code? 
          Drop a log payload and let's design digital masterpieces.
        </p>
      </div>

      <div className="border border-white/5 p-6 sm:p-8 rounded-lg bg-white/[0.01] shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
        {state !== 'sent' ? (
          <form onSubmit={handleFormSubmit} className="space-y-6">
            
            {/* Name Input */}
            <div className="relative border-b border-white/10 focus-within:border-[#00f3ff] transition-colors duration-200 pb-1">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={state === 'sending'}
                className="w-full bg-transparent border-none outline-none text-white p-1 text-xs sm:text-sm font-light placeholder:text-[#505050]"
                placeholder="YOUR NAME"
              />
            </div>

            {/* Email Input */}
            <div className="relative border-b border-white/10 focus-within:border-[#00f3ff] transition-colors duration-200 pb-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={state === 'sending'}
                className="w-full bg-transparent border-none outline-none text-white p-1 text-xs sm:text-sm font-light placeholder:text-[#505050]"
                placeholder="YOUR EMAIL"
              />
            </div>

            {/* Message Textarea */}
            <div className="relative border-b border-white/10 focus-within:border-[#00f3ff] transition-colors duration-200 pb-1">
              <textarea
                required
                rows={4}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                disabled={state === 'sending'}
                className="w-full bg-transparent border-none outline-none text-white p-1 text-xs sm:text-sm font-light placeholder:text-[#505050] resize-none"
                placeholder="YOUR MESSAGE DATA PAYLOAD..."
              />
            </div>

            {/* Simulated sending logs */}
            {state === 'sending' && (
              <div className="border border-white/5 bg-black/40 p-3 rounded text-[9px] text-[#8c8c8c] space-y-1 max-h-24 overflow-y-auto font-mono">
                {logs.map((log, lIdx) => (
                  <div key={lIdx}>
                    <span className="text-[#00f3ff]">&gt;</span> {log}
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={state === 'sending'}
                className={`flex items-center gap-1.5 px-6 py-3 border rounded-sm font-semibold text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                  state === 'sending'
                    ? 'border-white/10 text-white/20 bg-transparent cursor-not-allowed'
                    : 'border-white text-white bg-transparent hover:border-[#00f3ff] hover:text-[#00f3ff] shadow-sm hover:shadow-[0_0_15px_rgba(0,243,255,0.15)]'
                }`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                <Send className="w-3.5 h-3.5" /> Dispatch Payload
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-4 gap-4">
            <ShieldCheck className="w-14 h-14 text-[#00f3ff] animate-bounce" />
            <h4 
              className="font-bold text-white text-sm uppercase tracking-widest"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Payload Secured
            </h4>
            <div className="border border-white/5 bg-[#090909] p-4 rounded text-[9px] w-full max-w-md font-mono text-left">
              {logs.map((log, idx) => (
                <div key={idx} className="text-[#8c8c8c] mb-0.5">
                  <span className="text-[#00f3ff]">&gt;</span> {log}
                </div>
              ))}
            </div>
            <button
              onClick={() => setState('idle')}
              className="px-5 py-2.5 border border-white text-white hover:border-[#00f3ff] hover:text-[#00f3ff] rounded-sm text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Compose Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default ContactView;
