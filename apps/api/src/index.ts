import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

const app = express();
app.use(morgan('dev'));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/health', (_req, res) => res.json({ ok: true }));

// Minimal placeholder routes per plan
app.use('/api/auth', (req, res) => res.json({ route: 'auth' }));
app.use('/api/deals', (req, res) => res.json({ route: 'deals' }));
app.use('/api/links', (req, res) => res.json({ route: 'links' }));
app.use('/api/conversions', (req, res) => res.json({ route: 'conversions' }));
app.use('/api/wallet', (req, res) => res.json({ route: 'wallet' }));
app.use('/api/referrals', (req, res) => res.json({ route: 'referrals' }));
app.use('/api/merchants', (req, res) => res.json({ route: 'merchants' }));
app.use('/api/admin', (req, res) => res.json({ route: 'admin' }));

export default app;

if (require.main === module) {
  const port = process.env.PORT || 4000;
  app.listen(port, () => {
    console.log(`API listening on :${port}`);
  });
}
