import express from "express";
import crypto from "node:crypto";
import db, { isForeignKeyError } from "../db.js";

const router = express.Router();

// List all sellers
router.get("/", (req, res) => {
  const sellers = db.prepare("SELECT * FROM sellers ORDER BY name").all();
  res.json(sellers);
});

// Add a seller
router.post("/", (req, res) => {
  const { name, website } = req.body;
  if (!name?.trim()) {
    return res.status(400).json({ error: "Name is required." });
  }
  const seller = {
    id: crypto.randomUUID(),
    name: name.trim(),
    website: website ?? null,
  };
  db.prepare(
    "INSERT INTO sellers (id, name, website) VALUES (@id, @name, @website)",
  ).run(seller);
  res.status(201).json(seller);
});

// Update a seller
router.put("/:id", (req, res) => {
  const { name, website } = req.body;
  if (!name?.trim()) {
    return res.status(400).json({ error: "Name is required." });
  }
  const seller = {
    id: req.params.id,
    name: name.trim(),
    website: website ?? null,
  };
  const result = db
    .prepare(
      "UPDATE sellers SET name = @name, website = @website WHERE id = @id",
    )
    .run(seller);
  if (result.changes === 0) {
    return res.status(404).json({ error: "Seller not found." });
  }
  res.json(seller);
});

// Delete a seller
router.delete("/:id", (req, res) => {
  try {
    const result = db
      .prepare("DELETE FROM sellers WHERE id = ?")
      .run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Seller not found." });
    }
    res.status(204).end();
  } catch (err) {
    if (isForeignKeyError(err)) {
      return res
        .status(409)
        .json({ error: "This seller has assets and can't be deleted." });
    }
    throw err;
  }
});

export default router;
