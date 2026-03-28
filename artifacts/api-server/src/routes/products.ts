import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db/schema";
import { eq, and, sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (req, res) => {
  try {
    const { gender, category, featured, limit = "50", offset = "0" } = req.query as Record<string, string>;

    let conditions = [];

    if (gender && gender !== "all") {
      conditions.push(eq(productsTable.gender, gender as "men" | "women"));
    }
    if (category) {
      conditions.push(eq(productsTable.category, category));
    }
    if (featured !== undefined) {
      conditions.push(eq(productsTable.featured, featured === "true"));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const products = await db
      .select()
      .from(productsTable)
      .where(whereClause)
      .limit(parseInt(limit))
      .offset(parseInt(offset));

    const totalResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(productsTable)
      .where(whereClause);

    const total = Number(totalResult[0]?.count ?? 0);

    const formattedProducts = products.map((p) => ({
      ...p,
      price: parseFloat(p.price as string),
      originalPrice: p.originalPrice ? parseFloat(p.originalPrice as string) : null,
      rating: parseFloat(p.rating as string),
    }));

    res.json({ products: formattedProducts, total });
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const product = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, id))
      .limit(1);

    if (!product[0]) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    const p = product[0];
    res.json({
      ...p,
      price: parseFloat(p.price as string),
      originalPrice: p.originalPrice ? parseFloat(p.originalPrice as string) : null,
      rating: parseFloat(p.rating as string),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
