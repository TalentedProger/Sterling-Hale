import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { cartItemsTable, productsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

async function buildCart(sessionId: string) {
  const items = await db
    .select({
      id: cartItemsTable.id,
      productId: cartItemsTable.productId,
      size: cartItemsTable.size,
      color: cartItemsTable.color,
      quantity: cartItemsTable.quantity,
      sessionId: cartItemsTable.sessionId,
      product: productsTable,
    })
    .from(cartItemsTable)
    .innerJoin(productsTable, eq(cartItemsTable.productId, productsTable.id))
    .where(eq(cartItemsTable.sessionId, sessionId));

  const formattedItems = items.map((item) => ({
    id: item.id,
    productId: item.productId,
    size: item.size,
    color: item.color,
    quantity: item.quantity,
    sessionId: item.sessionId,
    product: {
      ...item.product,
      price: parseFloat(item.product.price as string),
      originalPrice: item.product.originalPrice
        ? parseFloat(item.product.originalPrice as string)
        : null,
      rating: parseFloat(item.product.rating as string),
    },
  }));

  const total = formattedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const itemCount = formattedItems.reduce((sum, item) => sum + item.quantity, 0);

  return { items: formattedItems, total, itemCount };
}

router.get("/cart", async (req, res) => {
  try {
    const { sessionId } = req.query as Record<string, string>;
    if (!sessionId) {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }
    const cart = await buildCart(sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to get cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/cart", async (req, res) => {
  try {
    const { productId, size, color, quantity, sessionId } = req.body;

    if (!productId || !size || !color || !quantity || !sessionId) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const existing = await db
      .select()
      .from(cartItemsTable)
      .where(
        and(
          eq(cartItemsTable.sessionId, sessionId),
          eq(cartItemsTable.productId, productId),
          eq(cartItemsTable.size, size),
          eq(cartItemsTable.color, color)
        )
      )
      .limit(1);

    if (existing[0]) {
      await db
        .update(cartItemsTable)
        .set({ quantity: existing[0].quantity + quantity })
        .where(eq(cartItemsTable.id, existing[0].id));
    } else {
      await db.insert(cartItemsTable).values({ productId, size, color, quantity, sessionId });
    }

    const cart = await buildCart(sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to add to cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/cart/:itemId", async (req, res) => {
  try {
    const itemId = parseInt(req.params.itemId);
    const { sessionId } = req.query as Record<string, string>;

    if (!sessionId) {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }

    await db
      .delete(cartItemsTable)
      .where(
        and(eq(cartItemsTable.id, itemId), eq(cartItemsTable.sessionId, sessionId))
      );

    const cart = await buildCart(sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to remove from cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/cart/:itemId/quantity", async (req, res) => {
  try {
    const itemId = parseInt(req.params.itemId);
    const { quantity, sessionId } = req.body;

    if (!sessionId || quantity === undefined) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    if (quantity <= 0) {
      await db.delete(cartItemsTable).where(eq(cartItemsTable.id, itemId));
    } else {
      await db
        .update(cartItemsTable)
        .set({ quantity })
        .where(eq(cartItemsTable.id, itemId));
    }

    const cart = await buildCart(sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Failed to update cart quantity");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
