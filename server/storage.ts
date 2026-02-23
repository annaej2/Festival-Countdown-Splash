import { db } from "./db";
import { signups, type InsertSignup, type Signup } from "@shared/schema";

export interface IStorage {
  createSignup(signup: InsertSignup): Promise<Signup>;
}

export class DatabaseStorage implements IStorage {
  async createSignup(signup: InsertSignup): Promise<Signup> {
    const [created] = await db.insert(signups).values(signup).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
