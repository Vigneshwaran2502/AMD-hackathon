import { useEffect, useState } from 'react';
import { Mic, ArrowUpRight, TrendingDown } from 'lucide-react';
import { auth } from '../lib/firebase';

export default function Dashboard() {
  const [insight, setInsight] = useState<{demand: string, reason: string} | null>(null);
  const [voiceInput, setVoiceInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceResult, setVoiceResult] = useState<any>(null);

  useEffect(() => {
    // Fetch mock data from our backend
    fetch('/api/predict-demand', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: 'tomatoes', pastSales: [10, 12, 15, 20, 25, 30] })
    }).then(r => r.json()).then(data => {
      setInsight(data);
    });
  }, []);

  const handleVoiceOrder = async () => {
    if (!voiceInput.trim()) return;
    setIsProcessing(true);
    try {
      const res = await fetch('/api/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voiceText: voiceInput })
      });
      const data = await res.json();
      setVoiceResult(data);
      setVoiceInput('');
    } catch (e) {
      console.error(e);
    }
    setIsProcessing(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800">Hello, {auth.currentUser?.displayName?.split(' ')[0] || 'Vendor'}!</h1>
          <p className="text-slate-500 mt-1">Here is your daily sourcing intelligence.</p>
        </div>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Total Savings (MTD)</span>
          <span className="text-3xl font-bold text-slate-800">₹4,280</span>
          <span className="text-sm font-medium text-emerald-600 flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" /> +12% from last month
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Waste Reduced</span>
          <span className="text-3xl font-bold text-slate-800">8.4 kg</span>
          <span className="text-sm font-medium text-emerald-600 flex items-center gap-1">
            <TrendingDown className="w-4 h-4" /> 24% less overstock
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Active Alerts</span>
          <span className="text-3xl font-bold text-amber-500">3</span>
          <span className="text-sm font-medium text-slate-600">Prices dropping for Onions</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Intelligence Section */}
        <div className="lg:col-span-2 bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg text-slate-800">AI Demand Intelligence</h3>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">Next 24 Hours</span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <div className="font-semibold text-slate-800">Tomatoes</div>
                <div className="text-sm text-slate-500">{insight?.reason || 'Loading prediction...'}</div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${insight?.demand === 'High' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                {insight?.demand || '...'} Demand
              </span>
            </div>
            
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <div className="font-semibold text-slate-800">Onions</div>
                <div className="text-sm text-slate-500">Supply surplus at KR Market.</div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-600">
                Medium Demand
              </span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-sm text-slate-700">
            <strong>Recommendation:</strong> Source 20kg Tomatoes from <strong>GreenFresh Ltd.</strong> (2.4km away) for best price-to-distance score (8.4/10).
          </div>
        </div>

        {/* Unity Buy */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm text-white flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-blue-500 opacity-10 rounded-full blur-3xl" />
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 relative z-10">Unity-Buy Opportunity</span>
          <h3 className="text-xl font-bold mt-3 relative z-10">Refined Sunflower Oil (15L)</h3>
          <p className="text-sm text-slate-400 mt-1 relative z-10">4 vendors nearby are ordering.</p>
          
          <div className="mt-6 relative z-10">
            <div className="text-3xl font-bold text-white">Save ₹120.00</div>
            <div className="text-xs text-slate-400 mt-1">If 2 more vendors join</div>
          </div>

          <div className="mt-5 bg-white/10 h-2 rounded-full overflow-hidden relative z-10">
            <div className="bg-blue-500 h-full w-[66%]" />
          </div>

          <button className="w-full py-3 mt-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors relative z-10">
            Join Group Order
          </button>
        </div>
      </div>

      {/* Voice Bar */}
      <div className="bg-white border-2 border-dashed border-blue-200 rounded-2xl p-4 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/30">
            <Mic className="w-5 h-5" />
          </div>
          
          <div className="flex-1 w-full flex gap-2">
            <input 
              type="text" 
              placeholder="E.g., 'Order 10kg tomatoes and 5kg onions from GreenFresh'"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all text-slate-700"
              value={voiceInput}
              onChange={e => setVoiceInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleVoiceOrder()}
              disabled={isProcessing}
            />
            <button 
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors whitespace-nowrap"
              onClick={handleVoiceOrder}
              disabled={isProcessing}
            >
              Parse & Order
            </button>
          </div>
        </div>

        {voiceResult && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm">
            <p className="font-semibold mb-2">Order Structured via AI:</p>
            <ul className="list-disc list-inside space-y-1">
              {voiceResult.items.map((item: any, i: number) => (
                <li key={i}>{item.quantity}{item.unit} of {item.item}</li>
              ))}
            </ul>
            <p className="mt-2 text-emerald-600">Supplier matched: <strong>{voiceResult.detectedSupplier}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}
