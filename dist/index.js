// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  contactRequests;
  blogPosts;
  constructor() {
    this.contactRequests = /* @__PURE__ */ new Map();
    this.blogPosts = /* @__PURE__ */ new Map();
    this.initializeBlogPosts();
  }
  initializeBlogPosts() {
    const posts = [
      {
        id: randomUUID(),
        title: "Modific\u0103ri Legislative \xEEn Contabilitate pentru 2025",
        slug: "modificari-legislative-contabilitate-2025",
        excerpt: "Descoper\u0103 principalele modific\u0103ri legislative care afecteaz\u0103 contabilitatea \xEEn 2025 \u0219i cum te preg\u0103te\u0219ti pentru noile reglement\u0103ri fiscale.",
        content: "# Modific\u0103ri Legislative \xEEn Contabilitate pentru 2025\n\nAnnul 2025 aduce modific\u0103ri importante \xEEn legisla\u021Bia fiscal\u0103 \u0219i contabil\u0103 din Rom\xE2nia...",
        image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: /* @__PURE__ */ new Date("2025-01-15"),
        createdAt: /* @__PURE__ */ new Date("2025-01-15")
      },
      {
        id: randomUUID(),
        title: "Ghid Complet PFA: Contabilitate \u0219i Obliga\u021Bii Fiscale",
        slug: "ghid-pfa-contabilitate-obligatii-fiscale",
        excerpt: "Tot ce trebuie s\u0103 \u0219tii despre contabilitatea PFA \xEEn 2025: declara\u021Bii, termene \u0219i optimizarea fiscal\u0103 pentru persoanele fizice autorizate.",
        content: "# Ghid Complet PFA: Contabilitate \u0219i Obliga\u021Bii Fiscale\n\nPersona fizic\u0103 autorizat\u0103 (PFA) este una dintre formele juridice...",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: /* @__PURE__ */ new Date("2025-01-10"),
        createdAt: /* @__PURE__ */ new Date("2025-01-10")
      },
      {
        id: randomUUID(),
        title: "Contabilitatea pentru Fonduri Europene: Ghid Practic",
        slug: "contabilitate-fonduri-europene-ghid-practic",
        excerpt: "Cum s\u0103 gestionezi corect contabilitatea pentru proiectele cu fonduri europene: raport\u0103ri, justific\u0103ri \u0219i conformitate.",
        content: "# Contabilitatea pentru Fonduri Europene: Ghid Practic\n\nProiectele finan\u021Bate din fonduri europene necesit\u0103 o abordare special\u0103...",
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        publishedAt: /* @__PURE__ */ new Date("2025-01-08"),
        createdAt: /* @__PURE__ */ new Date("2025-01-08")
      }
    ];
    posts.forEach((post) => {
      this.blogPosts.set(post.id, post);
    });
  }
  async createContactRequest(insertContactRequest) {
    const id = randomUUID();
    const contactRequest = {
      ...insertContactRequest,
      id,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.contactRequests.set(id, contactRequest);
    return contactRequest;
  }
  async getBlogPosts() {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime()
    );
  }
  async getBlogPostBySlug(slug) {
    return Array.from(this.blogPosts.values()).find((post) => post.slug === slug);
  }
  async createBlogPost(insertBlogPost) {
    const id = randomUUID();
    const blogPost = {
      ...insertBlogPost,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      publishedAt: insertBlogPost.publishedAt || /* @__PURE__ */ new Date()
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var contactRequests = pgTable("contact_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  image: text("image").notNull(),
  publishedAt: timestamp("published_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var insertContactRequestSchema = createInsertSchema(contactRequests).omit({
  id: true,
  createdAt: true
});
var insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  createdAt: true
});

// server/routes.ts
async function registerRoutes(app2) {
  app2.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactRequestSchema.parse(req.body);
      const contactRequest = await storage.createContactRequest(validatedData);
      res.json({ success: true, id: contactRequest.id });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : "Invalid request data"
      });
    }
  });
  app2.get("/api/blog", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to fetch blog posts"
      });
    }
  });
  app2.get("/api/blog/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to fetch blog post"
      });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
import compression from "compression";
import helmet from "helmet";
var app = express2();
app.use(compression());
var isProduction = process.env.NODE_ENV === "production";
var isVercel = process.env.VERCEL === "1";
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
    maxAge: 31536e3,
    includeSubDomains: true,
    preload: true
  }
}));
app.use((req, res, next) => {
  if (req.url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$/)) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader("ETag", "strong");
  }
  next();
});
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
    const port = parseInt(process.env.PORT || "5000", 10);
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true
    }, () => {
      log(`serving on port ${port}`);
    });
  } else if (!process.env.VERCEL) {
    serveStatic(app);
    const port = parseInt(process.env.PORT || "5000", 10);
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true
    }, () => {
      log(`serving on port ${port}`);
    });
  }
})();
var index_default = app;
export {
  index_default as default
};
