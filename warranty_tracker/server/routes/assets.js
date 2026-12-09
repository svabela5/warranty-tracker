import express from "express";
import crypto from "node:crypto";
import db, { isForeignKeyError } from "../db.js";

const router = express.Router();

function toNumberOrNull(value) {
  if (value === "" || value === null || value === undefined) return null;
  return Number(value);
}

// Turn whatever the frontend sent into a clean asset object
function cleanAsset(body) {
  return {
    name: body.name?.trim(),
    sellerId: body.sellerId,
    purchaseDate: body.purchaseDate,
    warrantyMonths: toNumberOrNull(body.warrantyMonths),
    price: toNumberOrNull(body.price),
    serialNumber: body.serialNumber?.trim() || null,
  };
}

function validate(asset) {
  if (!asset.name) return "Name is required.";
  if (!asset.sellerId) return "Seller is required.";
  if (!asset.purchaseDate) return "Purchase date is required.";
  return null;
}

// List all assets
router.get("/", (req, res) => {
  const assets = db
    .prepare("SELECT * FROM assets ORDER BY purchaseDate DESC")
    .all();
  res.json(assets);
});

// Add an asset
router.post("/", (req, res) => {
  const asset = { id: crypto.randomUUID(), ...cleanAsset(req.body) };
  const error = validate(asset);
  if (error) return res.status(400).json({ error });

  try {
    db.prepare(
      `
      INSERT INTO assets (id, name, sellerId, purchaseDate, warrantyMonths, price, serialNumber)
      VALUES (@id, @name, @sellerId, @purchaseDate, @warrantyMonths, @price, @serialNumber)
    `,
    ).run(asset);
    res.status(201).json(asset);
  } catch (err) {
    if (isForeignKeyError(err)) {
      return res.status(400).json({ error: "That seller doesn't exist." });
    }
    throw err;
  }
});

// Update an asset
router.put("/:id", (req, res) => {
  const asset = { id: req.params.id, ...cleanAsset(req.body) };
  const error = validate(asset);
  if (error) return res.status(400).json({ error });

  try {
    const result = db
      .prepare(
        `
      UPDATE assets SET
        name = @name, sellerId = @sellerId, purchaseDate = @purchaseDate,
        warrantyMonths = @warrantyMonths, price = @price, serialNumber = @serialNumber
      WHERE id = @id
    `,
      )
      .run(asset);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Asset not found." });
    }
    res.json(asset);
  } catch (err) {
    if (isForeignKeyError(err)) {
      return res.status(400).json({ error: "That seller doesn't exist." });
    }
    throw err;
  }
});

// Delete an asset
router.delete("/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM assets WHERE id = ?")
    .run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: "Asset not found." });
  }
  res.status(204).end();
});

export default router;
