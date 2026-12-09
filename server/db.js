import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const dataDir = process.env.DATA_DIR || "./data";
fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "warranty.db"));
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS sellers (
    id      TEXT PRIMARY KEY,
    name    TEXT NOT NULL,
    website TEXT
  );

  CREATE TABLE IF NOT EXISTS assets (
    id             TEXT PRIMARY KEY,
    name           TEXT NOT NULL,
    sellerId       TEXT NOT NULL REFERENCES sellers(id) ON DELETE RESTRICT,
    purchaseDate   TEXT NOT NULL,
    warrantyMonths INTEGER,
    price          REAL,
    serialNumber   TEXT
  );
`);

export function isForeignKeyError(err) {
  return err.message?.includes("FOREIGN KEY constraint failed");
}

export default db;
