import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const MONGIKE_API_KEY = process.env.MONGIKE_API_KEY;
const MONGIKE_BEARER_TOKEN = process.env.MONGIKE_BEARER_TOKEN;

app.post('/api/payments/initiate', async (req, res) => {
  try {
    const { amount, buyer_phone, fee_payer, order_id } = req.body;

    if (!MONGIKE_API_KEY || !MONGIKE_BEARER_TOKEN) {
      return res.status(500).json({ status: 'error', message: 'API credentials not configured on server' });
    }

    const payload = {
      order_id: order_id || `ORDER-${Date.now()}`,
      amount: amount,
      buyer_phone: buyer_phone,
      fee_payer: fee_payer || 'MERCHANT'
    };

    const response = await fetch('https://mongike.com/api/v1/payments/mobile-money/tanzania', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': MONGIKE_API_KEY,
        'Authorization': `Bearer ${MONGIKE_BEARER_TOKEN}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (error) {
    console.error('Error initiating payment:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
});

export default app;
