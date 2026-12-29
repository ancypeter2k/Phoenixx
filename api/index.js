let app;
let initError;

try {
  const mod = await import('../app.js');
  app = mod.default;
} catch (err) {
  initError = err;
}

export default function handler(req, res) {
  if (initError) {
    res.status(500).send(`Startup Error: ${initError.message}\n\n${initError.stack}`);
    return;
  }
  app(req, res);
}
