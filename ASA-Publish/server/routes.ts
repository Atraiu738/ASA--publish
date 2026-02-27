import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSiteSchema, nameCheckSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/names/check", async (req, res) => {
    try {
      const parsed = nameCheckSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid project name" });
      }
      const { name } = parsed.data;
      const fullDomain = name.toLowerCase();
      const existing = await storage.getSiteByDomain(fullDomain);
      return res.json({ available: !existing, name: fullDomain });
    } catch (error) {
      return res.status(500).json({ message: "Error checking name" });
    }
  });

  app.post("/api/sites", async (req, res) => {
    try {
      const parsed = insertSiteSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid project data", errors: parsed.error.flatten() });
      }

      const existing = await storage.getSiteByDomain(parsed.data.fullDomain);
      if (existing) {
        return res.status(409).json({ message: "Project name already taken" });
      }

      const site = await storage.createSite(parsed.data);
      return res.status(201).json(site);
    } catch (error) {
      return res.status(500).json({ message: "Error creating project" });
    }
  });

  app.get("/api/sites", async (_req, res) => {
    try {
      const sites = await storage.getAllSites();
      return res.json(sites);
    } catch (error) {
      return res.status(500).json({ message: "Error fetching projects" });
    }
  });

  app.get("/api/sites/:id", async (req, res) => {
    try {
      const site = await storage.getSite(req.params.id);
      if (!site) {
        return res.status(404).json({ message: "Project not found" });
      }
      await storage.incrementVisits(site.id);
      return res.json({ ...site, visits: site.visits + 1 });
    } catch (error) {
      return res.status(500).json({ message: "Error fetching project" });
    }
  });

  app.get("/site/live/:name", async (req, res) => {
    try {
      const name = req.params.name.toLowerCase();
      let site = await storage.getSiteByDomain(name);
      if (!site) {
        site = await storage.getSite(req.params.name);
      }
      if (!site) {
        return res.status(404).send(`<!DOCTYPE html><html><head><title>Not Found</title></head><body style="font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0a0a0a;color:#fafafa"><div style="text-align:center"><h1>Project Not Found</h1><p>This project doesn't exist or has been removed.</p><a href="/" style="color:#7c3aed">Go to ASApublish</a></div></body></html>`);
      }
      await storage.incrementVisits(site.id);
      if (site.htmlContent && (site.language === "html" || site.language === "react")) {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(site.htmlContent);
      } else if (site.siteUrl) {
        return res.redirect(site.siteUrl);
      } else if (site.htmlContent) {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        const escapedCode = site.htmlContent.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return res.send(`<!DOCTYPE html><html><head><title>${site.siteName}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Fira Code',monospace,system-ui;background:#0d1117;color:#c9d1d9;min-height:100vh;padding:2rem}h1{font-size:1.5rem;margin-bottom:.5rem;color:#58a6ff}p{color:#8b949e;margin-bottom:1.5rem;font-size:.875rem}pre{background:#161b22;border:1px solid #30363d;border-radius:.5rem;padding:1.5rem;overflow-x:auto;font-size:.875rem;line-height:1.6}</style></head><body><h1>${site.siteName}</h1><p>${site.language.toUpperCase()} • Published on ASApublish</p><pre><code>${escapedCode}</code></pre></body></html>`);
      } else {
        return res.status(404).send(`<!DOCTYPE html><html><head><title>${site.siteName}</title></head><body style="font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0a0a0a;color:#fafafa"><div style="text-align:center"><h1>${site.siteName}</h1><p style="color:#a1a1aa">This project has no content yet.</p></div></body></html>`);
      }
    } catch (error) {
      return res.status(500).send("Error loading project");
    }
  });

  return httpServer;
}
