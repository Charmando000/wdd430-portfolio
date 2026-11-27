import { neon } from "@neondatabase/serverless";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password: string;
}

const sql = neon(process.env.POSTGRES_URL!);

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const rows = await sql`
    SELECT id, name, email, password
    FROM users
    WHERE LOWER(email) = LOWER(${email})
    LIMIT 1
  `;

  return (rows[0] as UserRecord | undefined) ?? null;
}
