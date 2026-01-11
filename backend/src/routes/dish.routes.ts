import express from "express";
import { addDish, getAllDishes } from "../controllers/Dish.controller.ts";
const dishRouter = express.Router();

dishRouter.post("/add-dish/:id/dishes", addDish);
dishRouter.get("/see/:id/dishes", getAllDishes);
export default dishRouter;
