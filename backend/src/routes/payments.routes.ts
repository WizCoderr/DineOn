import express from "express";
import paymenrt from "../controllers/payment.controller";
const paymetRouter = express.Router();
paymetRouter.post("/intent",paymenrt );

export default paymetRouter