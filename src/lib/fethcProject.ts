import { db } from "@/db";
import { projeks } from "@/db/schema";

export async function fetchProjects() {
  const data = await db.select().from(projeks);
  return data;
}
