import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

try {
  const { default: userRouter } = await import('../routes/userRoutes.js');
  app.use('/', userRouter);
  app.get('*', (req, res) => res.send('OK - userRoutes loaded'));
} catch(e) {
  app.get('*', (req, res) => res.status(500).send(`CRASH: ${e.message}\n\n${e.stack}`));
}

export default app;
