import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import compression from "compression";
import helmet from "helmet";

const app = express();

// Enable compression
app.use(compression());

// Security headers with helmet
const isProduction = process.env.NODE_ENV === "production";
const isVercel = process.env.VERCEL === "1";

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://cdn.jsdelivr.net", "https://replit.com", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "https://images.unsplash.com", "https://*.unsplash.com", "https://wpfitness.eu", "data:"],
      connectSrc: ["'self'", "https://api.emailjs.com"],
      frameSrc: ["'self'", "https://www.google.com"]
    }
  },
  crossOriginOpenerPolicy: isProduction && isVercel ? false : { policy: "same-origin" },
  crossOriginEmbedderPolicy: isProduction && isVercel ? false : { policy: "require-corp" },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

// Static file caching
app.use((req, res, next) => {
  if (req.url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$/)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('ETag', 'strong');
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // Only setup Vite middleware in development
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
    
    // Start server only in development
    const port = parseInt(process.env.PORT || '5000', 10);
    const host = process.platform === 'darwin' ? '127.0.0.1' : '0.0.0.0';
    server.listen(port, host, () => {
      log(`serving on port ${port}`);
    });
  } else if (!process.env.VERCEL) {
    // For production builds not on Vercel (local production testing)
    serveStatic(app);
    const port = parseInt(process.env.PORT || '5000', 10);
    const host = process.platform === 'darwin' ? '127.0.0.1' : '0.0.0.0';
    server.listen(port, host, () => {
      log(`serving on port ${port}`);
    });
  }
  
  // For Vercel, just return the app without calling listen
})();

// Export the app for Vercel serverless functions
export default app;
