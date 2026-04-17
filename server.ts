import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Wait, no Google Maps or STT dependencies yet. Let's use simple mock logic + dummy outputs for APIs to keep it lightweight.
  // We can pass data through simple text parsing for Voice, and mocked logic for others.

  // 1. Demand Prediction
  app.post("/api/predict-demand", (req, res) => {
    const { productId, pastSales } = req.body; // past sales is array of numbers
    if (!pastSales || pastSales.length === 0) {
      return res.json({ demand: "Medium", confidence: 0.5, reason: "Insufficient data" });
    }
    const recent = pastSales.slice(-3).reduce((a: number, b: number) => a + b, 0) / 3;
    const historical = pastSales.reduce((a: number, b: number) => a + b, 0) / pastSales.length;
    
    let demand = "Medium";
    if (recent > historical * 1.2) demand = "High";
    else if (recent < historical * 0.8) demand = "Low";
    
    res.json({ demand, historicalAvg: historical, recentAvg: recent, reason: `Recent trend shows ${demand.toLowerCase()} volume` });
  });

  // 2. Smart Supplier Optimization
  app.post("/api/get-best-supplier", (req, res) => {
    const { suppliers } = req.body; 
    // expected: [{ id, name, price, distance, rating }]
    if (!suppliers || suppliers.length === 0) return res.status(400).json({ error: "No suppliers provided" });

    // Formula: score = price + (distance * 0.5)
    // Lower score is better
    const scored = suppliers.map((s: any) => ({
      ...s,
      score: s.price + (s.distance * 0.5)
    })).sort((a: any, b: any) => a.score - b.score);

    res.json({ recommended: scored[0], alternatives: scored.slice(1) });
  });

  // 3. Group Buy Simulation
  app.get("/api/group-buy", (req, res) => {
    // Return dummy group buy opportunities nearby
    res.json({
      opportunities: [
        { id: "gb1", product: "Refined Sunflower Oil (15L)", currentOrders: 4, neededOrders: 6, maxSavings: 120, unitPrice: 2100 },
        { id: "gb2", product: "Onions (50kg Bag)", currentOrders: 2, neededOrders: 5, maxSavings: 250, unitPrice: 1500 }
      ]
    });
  });

  // 4. Voice Processing Mock
  app.post("/api/place-order", (req, res) => {
    const { voiceText } = req.body; 
    // Extract numbers and keywords (Very simple mock AI text parsing)
    const normalized = voiceText.toLowerCase();
    
    // Example: "Order 10kg tomatoes and 5kg onions from GreenFresh"
    let parsedItems = [];
    if (normalized.includes("tomato")) parsedItems.push({ item: "Tomatoes", quantity: 10, unit: "kg" });
    if (normalized.includes("onion")) parsedItems.push({ item: "Onions", quantity: 5, unit: "kg" });
    if (normalized.includes("rice")) parsedItems.push({ item: "Rice", quantity: 10, unit: "kg" });
    
    if (parsedItems.length === 0) parsedItems.push({ item: "Unknown Item", quantity: 1, unit: "unit" });

    const targetSupplier = normalized.includes("greenfresh") ? "GreenFresh" : "Best Match Supplier";

    res.json({
      status: "success",
      detectedSupplier: targetSupplier,
      items: parsedItems,
      rawText: voiceText,
      message: "Order items successfully extracted from voice."
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
