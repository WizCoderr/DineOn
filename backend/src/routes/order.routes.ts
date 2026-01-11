import express from "express";

import {
    addOrder,
    getAllOrders,
    getOrderByUserId,
    updateOrderStatus,
    getOrderByRestaurantId,
} from "../controllers/Order.controller";

const OrderRouter = express.Router();

OrderRouter.post("/add", addOrder);
OrderRouter.get("/see", getAllOrders);
OrderRouter.get("/user/:userId", getOrderByUserId);
OrderRouter.get("/restaurant/:restaurantId", getOrderByRestaurantId);
OrderRouter.patch("/update/:orderId", updateOrderStatus);

export default OrderRouter;