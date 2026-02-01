// server.js
const express = require("express");
const app = express();

app.use(express.json()); // para leer JSON del body

class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }
}

class Factura {
  constructor() {
    this.items = [];
  }

  anadir(producto) {
    this.items.push(producto);
  }

  totalConIva(iva = 0.12) {
    const subtotal = this.items.reduce((t, p) => t + p.precio, 0);
    return subtotal * (1 + iva);
  }
}

// "BD" en memoria (solo para practicar)
const factura1 = new Factura();

// Health check
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// 1) Agregar producto a la factura
app.post("/factura/items", (req, res) => {
  const { nombre, precio } = req.body;

  if (typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({ error: "nombre es requerido (string)" });
  }
  if (typeof precio !== "number" || !Number.isFinite(precio) || precio <= 0) {
    return res.status(400).json({ error: "precio debe ser number > 0" });
  }

  const producto = new Producto(nombre.trim(), precio);
  factura1.anadir(producto);

  res.status(201).json({ message: "Item agregado", item: producto });
});

// 2) Listar items
app.get("/factura/items", (req, res) => {
  res.json({ items: factura1.items });
});

// 3) Obtener totales
app.get("/factura/total", (req, res) => {
  // opcional: permitir iva por query ?iva=0.15
  const iva = req.query.iva ? Number(req.query.iva) : 0.12;
  if (!Number.isFinite(iva) || iva < 0 || iva > 1) {
    return res.status(400).json({ error: "iva debe estar entre 0 y 1. Ej: 0.12" });
  }

  const subtotal = factura1.items.reduce((t, p) => t + p.precio, 0);
  const total = factura1.totalConIva(iva);

  res.json({
    subtotal,
    iva,
    total,
  });
});

// 4) Vaciar factura
app.delete("/factura/items", (req, res) => {
  factura1.items = [];
  res.json({ message: "Factura vaciada" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));