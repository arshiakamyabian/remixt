// One-off schema setup: `node scripts/migrate.mjs`
// A numbered migration, up or back down: `node scripts/migrate.mjs 001_source_types up|down`
// (files in migrations/; the app also applies the "up" ones itself on first use).
// Requires DATABASE_URL in the environment (or .env.local, loaded below).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadDotEnvLocal() {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  }
}

loadDotEnvLocal();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set (checked env and .env.local).");
  process.exit(1);
}

const sql = postgres(connectionString, { onnotice: () => {} });
const [name, direction = "up"] = process.argv.slice(2);
if (name && (!/^\d{3}_[a-z0-9_]+$/.test(name) || !["up", "down"].includes(direction))) {
  console.error("Usage: node scripts/migrate.mjs [<NNN_name> up|down]");
  process.exit(1);
}
const file = name ? path.join(__dirname, "..", "migrations", `${name}.${direction}.sql`) : path.join(__dirname, "schema.sql");

try {
  await sql.unsafe(fs.readFileSync(file, "utf8"));
  console.log(name ? `Migration ${name} ${direction}: done.` : "Schema applied.");
} finally {
  await sql.end();
}
