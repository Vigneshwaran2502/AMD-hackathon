import { useEffect, useState } from 'react';
import { MapPin, Star, Truck } from 'lucide-react';

export default function Sourcing() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [bestMatch, setBestMatch] = useState<any>(null);
  const [groupBuys, setGroupBuys] = useState<any[]>([]);

  useEffect(() => {
    // Mock Suppliers
    const mockSuppliers = [
      { id: 's1', name: 'GreenFresh Ltd.', price: 40, distance: 2.4, rating: 4.8 },
      { id: 's2', name: 'City Market Wholesale', price: 38, distance: 6.5, rating: 4.2 },
      { id: 's3', name: 'Local Farmer Direct', price: 45, distance: 1.0, rating: 4.9 },
    ];

    fetch('/api/get-best-supplier', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ suppliers: mockSuppliers })
    }).then(r => r.json()).then(data => {
      setBestMatch(data.recommended);
      setSuppliers(data.alternatives);
    });

    fetch('/api/group-buy').then(r => r.json()).then(data => {
      setGroupBuys(data.opportunities);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-0">
      <header className="mb-4">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800">Sourcing & Deals</h1>
        <p className="text-slate-500 mt-1">Find the best suppliers and join group buys.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Supplier Optimization */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">Smart Supplier Suggestion</h2>
          
          {bestMatch && (
            <div className="bg-white border-2 border-blue-500 rounded-2xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Best Match
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{bestMatch.name}</h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <span className="block text-xs text-slate-500 uppercase">Price/kg</span>
                  <span className="font-semibold text-slate-800">₹{bestMatch.price}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500 uppercase">Distance</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1"><MapPin className="w-3 h-3"/> {bestMatch.distance}km</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500 uppercase">Rating</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400"/> {bestMatch.rating}</span>
                </div>
              </div>

              <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm border border-blue-100 flex items-start gap-2">
                 <Truck className="w-5 h-5 shrink-0 mt-0.5" />
                 <p>Optimized Match! Scoring formula values proximity to preserve freshness. (Score: {bestMatch.score.toFixed(1)})</p>
              </div>
            </div>
          )}

          <div className="space-y-3 mt-4">
            <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wide">Alternatives</h4>
            {suppliers.map(s => (
              <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
                <div>
                  <p className="font-semibold text-slate-800">{s.name}</p>
                  <p className="text-xs text-slate-500 mt-1 flex gap-3">
                    <span>₹{s.price}/kg</span>
                    <span>{s.distance}km</span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 uppercase">Score</div>
                  <div className="font-bold text-slate-700">{s.score.toFixed(1)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Group Buying Opportunities */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">Unity-Buy Deals</h2>
          <p className="text-sm text-slate-500 mb-4">Join forces with nearby vendors to unlock bulk pricing.</p>
          
          <div className="space-y-4">
            {groupBuys.map(buy => (
              <div key={buy.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm text-white">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold">{buy.product}</h3>
                    <p className="text-sm text-slate-400">Regular: ₹{buy.unitPrice}</p>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                    Save up to ₹{buy.maxSavings}
                  </div>
                </div>

                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">{buy.currentOrders} orders</span>
                  <span className="text-slate-400">Goal: {buy.neededOrders}</span>
                </div>
                
                <div className="bg-white/10 h-2 rounded-full overflow-hidden mb-6">
                  <div 
                    className="bg-blue-500 h-full transition-all" 
                    style={{ width: `${(buy.currentOrders / buy.neededOrders) * 100}%` }}
                  />
                </div>

                <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors text-sm">
                  Join Order
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
