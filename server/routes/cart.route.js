import express from "express";
const router = express.Router();
import protect from "../middleware/authMiddleware.js";
import {
  getCarts,
  createCarts,
  updateCarts,
  deleteCarts,
  getCartStats,
} from "../controllers/cart.controller.js";
router.get("/", protect, getCarts);
router.post("/items", protect, createCarts);
router
  .route("/items/:itemId")
  .patch(protect, updateCarts)
  .delete(protect, deleteCarts);
router.get("/admin/cart-stats", protect, getCartStats);
export default router;
