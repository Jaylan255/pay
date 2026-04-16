import React from 'react';
import PaymentForm from './components/PaymentForm';

export default function App() {
  return (
    <div className="h-screen w-screen bg-zinc-50 text-zinc-900 font-sans flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-56 bg-zinc-950 text-white flex flex-col p-6 shrink-0">
        <div className="font-extrabold text-[24px] mb-12 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
          Swamedia
        </div>
        
        <div className="flex flex-col gap-2">
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors bg-violet-600 text-white shadow-lg shadow-violet-600/20"
          >
            Malipo (Payments)
          </button>
        </div>
        
        <div className="mt-auto">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
            Msaada (Support)
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-[24px] font-extrabold text-zinc-900">Swamedia Pay</h1>
            <p className="text-zinc-500 text-sm mt-1">Tuma ombi la malipo (STK Push) moja kwa moja</p>
          </div>
        </div>

        <div className="flex-1">
          <PaymentForm />
        </div>
      </div>
    </div>
  );
}
