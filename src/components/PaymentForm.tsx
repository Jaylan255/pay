import React, { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function PaymentForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    amount: '',
    buyer_phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    setMessage('');

    try {
      // Generate a unique order ID
      const order_id = `ORDER-${Date.now()}`;
      
      const payload = {
        order_id,
        amount: parseFloat(formData.amount),
        buyer_phone: formData.buyer_phone,
        fee_payer: 'MERCHANT' // Default to Merchant paying the fee
      };

      const response = await fetch('/api/payments/initiate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && (data.status === 'success' || data.status === true || data.data)) {
        setStatus('success');
        setMessage('Ombi limetumwa! Tafadhali angalia simu yako na uweke PIN kukamilisha malipo. (Inasubiri...)');
        setFormData({ amount: '', buyer_phone: '' }); // Reset fields
      } else {
        setStatus('error');
        setMessage(data.message || 'Imeshindwa kutuma STK Push. Tafadhali hakikisha namba ni sahihi.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      setStatus('error');
      setMessage('Kuna tatizo la mtandao. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col max-w-2xl shadow-sm">
      <div className="text-base font-bold mb-5 flex justify-between items-center text-zinc-900">
        Initiate New Payment
        <span className="text-xs font-medium text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> API Live
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-semibold text-zinc-600">Namba ya Simu (Phone Number)</label>
          <input
            type="text"
            name="buyer_phone"
            value={formData.buyer_phone}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl border border-zinc-200 text-sm bg-zinc-50/50 focus:outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition-all"
            placeholder="Mfano: 255712345678"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-semibold text-zinc-600">Kiasi (Amount in TZS)</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="100"
            className="px-4 py-3 rounded-xl border border-zinc-200 text-sm bg-zinc-50/50 focus:outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition-all"
            placeholder="Mfano: 5000"
          />
        </div>

        <button
          type="submit"
          disabled={loading || status === 'success'}
          className="bg-violet-600 text-white border-none p-3.5 rounded-xl font-semibold cursor-pointer mt-2 hover:bg-violet-700 transition-all disabled:opacity-70 flex justify-center items-center gap-2 shadow-sm shadow-violet-600/20"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Inatuma STK Push...
            </>
          ) : status === 'success' ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Inasubiri uweke PIN...
            </>
          ) : (
            'Pay (Tuma STK Push)'
          )}
        </button>
      </form>

      {status !== 'idle' && (
        <div className={`mt-5 p-4 rounded-xl flex items-start gap-3 text-sm ${
          status === 'success' ? 'bg-violet-50 text-violet-900 border border-violet-100' : 'bg-red-50 text-red-900 border border-red-100'
        }`}>
          {status === 'success' ? (
            <Loader2 className="text-violet-600 shrink-0 mt-0.5 animate-spin" size={18} />
          ) : (
            <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={18} />
          )}
          <p className="font-medium leading-relaxed">{message}</p>
        </div>
      )}

      {status === 'success' && (
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors text-center w-full"
        >
          Ghairi / Tuma ombi jipya
        </button>
      )}
    </div>
  );
}
