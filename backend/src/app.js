import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/apiRoutes.js';

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: true
  })
);
app.use(express.json({ limit: '25mb' }));

app.use('/api', apiRoutes);

app.get('/', (_req, res) => {
  res.json({
    name: 'International Pioneers School (IPS) Learning API',
    docs: '/api/health'
  });
});

export default app;
