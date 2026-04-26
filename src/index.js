import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './db.js';
import { apiRouter } from './routes.js';

// ES Module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Optionally wait for DB connection, but we just trigger it
connectDB();

// API Routes
app.use('/api', apiRouter);

// Serve static frontend from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// Fallback to index.html for Single Page Application routing (if we had it)
// or just return 404 for unknown Routes
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../public/index.html'));
});

// Setup Port - only start if NOT in Vercel. 
// Vercel serverless functions manage their own startup.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 API Docs / Frontend available at http://localhost:${PORT}`);
    console.log(`🔌 Endpoints active at http://localhost:${PORT}/api/*`);
  });
}

export default app;
