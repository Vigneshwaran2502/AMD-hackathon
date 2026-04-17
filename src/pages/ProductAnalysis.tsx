import { useState } from 'react';
import { Search, TrendingUp, AlertTriangle } from 'lucide-react';

export default function ProductAnalysis() {
  const [product, setProduct] = useState('tomatoes');
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      // Mock past sales array based on input
      const pastSales = product.toLowerCase() === 'onions' ? [50, 45, 40, 30] : [10, 15, 20, 30];
      const res = await fetch('/api/predict-demand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product, pastSales })
      });
      const data = await res.json();
      setPrediction(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 md:pb-0">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800">Product Analysis</h1>
        <p className="text-slate-500 mt-1">Predict demand and reduce waste with AI.</p>
      </header>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-slate-700"
              placeholder="Enter product name (e.g. Tomatoes, Onions)..."
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>
          <button 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors whitespace-nowrap"
            onClick={handlePredict}
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Predict Demand'}
          </button>
        </div>

        {prediction && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className={`p-6 border rounded-xl flex flex-col gap-2 ${
              prediction.demand === 'High' ? 'bg-red-50 border-red-200' :
              prediction.demand === 'Low' ? 'bg-blue-50 border-blue-200' :
              'bg-emerald-50 border-emerald-200'
            }`}>
              <span className="text-sm font-semibold uppercase tracking-wider opacity-70">Predicted Demand</span>
              <span className="text-4xl font-black">{prediction.demand}</span>
              <p className="text-sm mt-2 font-medium">{prediction.reason}</p>
            </div>
            
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Waste Reduction Tip
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {prediction.demand === 'High' 
                  ? "Stock up. Based on predictive volume, you avoid missing out on potential sales."
                  : "Order 20% less than usual. Ordering normal bulk will result in ~4-5kg of wasted produce by end of week."}
              </p>
              
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-sm">
                <span className="text-slate-500">Historical Avg: {prediction.historicalAvg.toFixed(1)}kg</span>
                <span className="text-slate-500">Recent Trend: {prediction.recentAvg.toFixed(1)}kg</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
         <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" /> Recent Waste Savings
         </h3>
         <div className="flex items-center gap-4 p-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl">
           <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center shrink-0">🌱</div>
           <div>
             <p className="font-semibold">You reduced 2kg food waste this week!</p>
             <p className="text-xs text-emerald-600 mt-1">Saved ₹120 by matching your orders to our AI demand forecasts.</p>
           </div>
         </div>
      </div>
    </div>
  );
}
