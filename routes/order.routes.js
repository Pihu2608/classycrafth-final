const express = require("express");
const router = express.Router();

const orderController = require("../controllers/order.controller");
const auth = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");

/* =========================
   🛡️ ADMIN ORDER ROUTES
   (ALWAYS KEEP ABOVE :id)
========================= */

router.get(
  "/admin/all",
  auth,
  allowRoles("admin"),
  orderController.getAllOrdersAdmin
);

router.get(
  "/admin/:id",
  auth,
  allowRoles("admin"),
  orderController.getSingleOrderAdmin
);

router.put(
  "/admin/:id/status",
  auth,
  allowRoles("admin"),
  orderController.updateOrderStatus
);

/* =========================
   📦 USER ORDER ROUTES
========================= */

router.post("/place", auth, orderController.placeOrder);

router.get("/my", auth, orderController.getMyOrders);

/* ⚠️ KEEP THIS ALWAYS LAST */
router.get("/:id", auth, orderController.getOrderById);

module.exports = router;
