import express from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import type { Catalog, Product, Result } from "../types/index.ts";
const db: Catalog = JSON.parse(
  readFileSync(new URL("./data.json", import.meta.url), "utf8"),
);
const app = express();
app.use(cors());
app.get("/catalog", (_, r) => r.json(db));
app.get(["/products", "/search", "/suggestions"], (req, res) => {
  const {
    q = "",
    category,
    brand,
    min = 0,
    max = Infinity,
    sort,
    page = 1,
    limit = 12,
  } = req.query;
  const list = db.products.filter(
    (p) =>
      (!category || category === p.category) &&
      (!brand || brand === p.brand) &&
      p.price >= Number(min) &&
      p.price <= Number(max) &&
      p.name
        .toLocaleLowerCase("tr")
        .includes(String(q).toLocaleLowerCase("tr")),
  );
  if (sort === "asc" || sort === "desc")
    list.sort((a, b) => (a.price - b.price) * (sort === "asc" ? 1 : -1));
  const n = Math.min(160, Math.max(1, Number(limit) || 12)),
    i = Math.max(0, (Number(page) - 1) * n || 0);
  res.json({
    items: list.slice(i, i + n),
    total: list.length,
  } satisfies Result<Product>);
});
app.get("/products/:id", (req, res, next) => {
  const p = db.products.find((x) => x.id === Number(req.params.id));
  if (p) res.json(p);
  else next();
});
app.get("/related/:id", (req, res) =>
  res.json(
    db.products
      .filter(
        (p) =>
          p.id !== +req.params.id &&
          p.category ===
            db.products.find((x) => x.id === +req.params.id)?.category,
      )
      .slice(0, 4),
  ),
);
for (const k of ["categories", "brands", "banners", "stores"] as const)
  app.get("/" + k, (_, r) => r.json(db[k]));
app.get("/campaigns", (_, r) => r.json(db.products.filter((p) => p.sale)));
app.get("/fast", (_, r) => r.json(db.products.filter((p) => p.fast)));
app.get("/popular", (_, r) => r.json(db.products.slice(0, 8)));
app.use((_, r) => r.status(404).json({ error: "Kayıt bulunamadı" }));
app.listen(Number(process.env.ZEN_API_PORT || 3001), "127.0.0.1");
