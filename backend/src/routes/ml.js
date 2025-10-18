
import { Router } from 'express';
import fetch from 'node-fetch';
import { auth } from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.post('/predict', async (req, res) => {
  try {
    const resp = await fetch('http://ml-service:5001/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body || {})
    });
    const data = await resp.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'ML service no disponible', detail: e.message });
  }
});

export default router;
