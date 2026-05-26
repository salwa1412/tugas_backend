const express = require("express");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const app = express();
app.use(express.json());

// ======================
// SUPABASE CONNECT
// ======================
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ======================
// GET - semua produk
// ======================
app.get("/api/produk", async (req, res) => {
  const { data, error } = await supabase
    .from("produk")
    .select("*");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ======================
// POST - tambah produk
// ======================
app.post("/api/produk", async (req, res) => {
  const { name, price, stock, category } = req.body;

  const { data, error } = await supabase
    .from("produk")
    .insert([
      {
        name,
        price,
        stock,
        category,
      },
    ])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({
    message: "Produk berhasil ditambahkan",
    data: data[0],
  });
});

// ======================
// PUT - update harga & stok
// ======================
app.put("/api/produk/:id", async (req, res) => {
  const id = req.params.id;
  const { price, stock } = req.body;

  const { data, error } = await supabase
    .from("produk")
    .update({
      price,
      stock,
    })
    .eq("id", id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (data.length === 0) {
    return res.status(404).json({ message: "Produk tidak ditemukan" });
  }

  res.json({
    message: "Produk berhasil diupdate",
    data: data[0],
  });
});

// ======================
// DELETE - hapus produk
// ======================
app.delete("/api/produk/:id", async (req, res) => {
  const id = req.params.id;

  const { data, error } = await supabase
    .from("produk")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (data.length === 0) {
    return res.status(404).json({ message: "Produk tidak ditemukan" });
  }

  res.json({
    message: "Produk berhasil dihapus",
    data: data[0],
  });
});

// ======================
// SERVER
// ======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});