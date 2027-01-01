import express from 'express';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import healthRouter from './routes/health.js';

const app = express();
const port = process.env.PORT || 4000;
const currentDirectory = dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use('/api/health', healthRouter);
app.use(express.static(join(currentDirectory, '../frontend')));

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
