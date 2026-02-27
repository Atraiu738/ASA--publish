import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const SUPPORTED_LANGUAGES = [
  { id: "html", label: "HTML", icon: "🌐" },
  { id: "css", label: "CSS", icon: "🎨" },
  { id: "javascript", label: "JavaScript", icon: "⚡" },
  { id: "typescript", label: "TypeScript", icon: "📘" },
  { id: "python", label: "Python", icon: "🐍" },
  { id: "swift", label: "Swift (iOS)", icon: "🍎" },
  { id: "kotlin", label: "Kotlin (Android)", icon: "🤖" },
  { id: "java", label: "Java", icon: "☕" },
  { id: "csharp", label: "C#", icon: "🔷" },
  { id: "cpp", label: "C++", icon: "⚙️" },
  { id: "go", label: "Go", icon: "🐹" },
  { id: "rust", label: "Rust", icon: "🦀" },
  { id: "ruby", label: "Ruby", icon: "💎" },
  { id: "php", label: "PHP", icon: "🐘" },
  { id: "dart", label: "Dart (Flutter)", icon: "🎯" },
  { id: "react", label: "React / JSX", icon: "⚛️" },
] as const;

export const PUBLISH_TARGETS = [
  { id: "web", label: "Web", description: "Publish as a live website" },
  { id: "playstore", label: "Google Play Store", description: "Publish directly to Google Play Store" },
] as const;

export const publishedSites = pgTable("published_sites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  siteName: text("site_name").notNull(),
  domain: text("domain").notNull(),
  tld: text("tld").notNull(),
  fullDomain: text("full_domain").notNull().unique(),
  siteUrl: text("site_url"),
  htmlContent: text("html_content"),
  description: text("description"),
  status: text("status").notNull().default("active"),
  visits: integer("visits").notNull().default(0),
  language: text("language").notNull().default("html"),
  publishTarget: text("publish_target").notNull().default("web"),
  packageName: text("package_name"),
  appCategory: text("app_category"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSiteSchema = createInsertSchema(publishedSites).omit({
  id: true,
  visits: true,
  createdAt: true,
  status: true,
});

export type InsertSite = z.infer<typeof insertSiteSchema>;
export type PublishedSite = typeof publishedSites.$inferSelect;

export const nameCheckSchema = z.object({
  name: z.string().min(1).max(100).regex(/^[a-z0-9]([a-z0-9._-]*[a-z0-9])?$/i, "Invalid project name"),
});

export type NameCheck = z.infer<typeof nameCheckSchema>;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
