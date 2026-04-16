import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/payments/initiate", async (req, res) => {
    try {
      const apiKey = process.env.MONGIKE_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ status: "error", message: "MONGIKE_API_KEY is not configured on the server" });
      }

      const response = await fetch("https://mongike.com/api/v1/payments/mobile-money/tanzania", {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(req.body)
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Payment initiation error:", error);
      res.status(500).json({ status: "error", message: "Internal server error" });
    }
  });

  app.post("/api/payouts/withdraw", async (req, res) => {
    try {
      const apiKey = process.env.MONGIKE_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ status: "error", message: "MONGIKE_API_KEY is not configured on the server" });
      }

      const response = await fetch("https://mongike.com/api/v1/payouts/withdraw", {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(req.body)
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Payout error:", error);
      res.status(500).json({ status: "error", message: "Internal server error" });
    }
  });

  app.get("/api/wallet/balance", async (req, res) => {
    try {
      const token = process.env.MONGIKE_BEARER_TOKEN || process.env.MONGIKE_API_KEY;
      if (!token) {
        return res.status(500).json({ status: "error", message: "MONGIKE_BEARER_TOKEN is not configured on the server" });
      }

      const response = await fetch("https://mongike.com/api/v1/wallet/balance", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Wallet balance error:", error);
      res.status(500).json({ status: "error", message: "Internal server error" });
    }
  });

  app.get("/api/wallet/history", async (req, res) => {
    try {
      const token = process.env.MONGIKE_BEARER_TOKEN || process.env.MONGIKE_API_KEY;
      if (!token) {
        return res.status(500).json({ status: "error", message: "MONGIKE_BEARER_TOKEN is not configured on the server" });
      }

      const response = await fetch("https://mongike.com/api/v1/wallet/history", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Wallet history error:", error);
      res.status(500).json({ status: "error", message: "Internal server error" });
    }
  });

  // Webhook handler for Mongike callbacks
  app.post("/api/webhooks/mongike", (req, res) => {
    console.log("Received webhook from Mongike:", req.body);
    // In a production app, verify the webhook signature here
    // and update the transaction status in your database.
    res.status(200).json({ received: true });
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
