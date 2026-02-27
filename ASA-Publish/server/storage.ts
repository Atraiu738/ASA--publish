import {
  type PublishedSite,
  type InsertSite,
  type User,
  type InsertUser,
  publishedSites,
  users,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createSite(site: InsertSite): Promise<PublishedSite>;
  getSite(id: string): Promise<PublishedSite | undefined>;
  getSiteByDomain(fullDomain: string): Promise<PublishedSite | undefined>;
  getAllSites(): Promise<PublishedSite[]>;
  incrementVisits(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createSite(site: InsertSite): Promise<PublishedSite> {
    const [created] = await db.insert(publishedSites).values(site).returning();
    return created;
  }

  async getSite(id: string): Promise<PublishedSite | undefined> {
    const [site] = await db.select().from(publishedSites).where(eq(publishedSites.id, id));
    return site;
  }

  async getSiteByDomain(fullDomain: string): Promise<PublishedSite | undefined> {
    const [site] = await db
      .select()
      .from(publishedSites)
      .where(eq(publishedSites.fullDomain, fullDomain));
    return site;
  }

  async getAllSites(): Promise<PublishedSite[]> {
    return db.select().from(publishedSites).orderBy(desc(publishedSites.createdAt));
  }

  async incrementVisits(id: string): Promise<void> {
    const site = await this.getSite(id);
    if (site) {
      await db
        .update(publishedSites)
        .set({ visits: site.visits + 1 })
        .where(eq(publishedSites.id, id));
    }
  }
}

export const storage = new DatabaseStorage();
