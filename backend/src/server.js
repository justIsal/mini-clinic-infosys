import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`🚀 Server berjalan di port ${env.port}`);
  console.log(`🌍 Berjalan pada mode: ${env.nodeEnv}`);
});