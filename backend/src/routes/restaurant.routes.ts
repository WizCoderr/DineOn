import express from "express";
import {addRestaurant,getAllRestaurants} from "../controllers/Restaurant.controller";
import { addRestaurantAddress } from "../controllers/Adress.controller";
const RestaurantRouter = express.Router();

RestaurantRouter.post("/add", addRestaurant);
RestaurantRouter.get("/see", getAllRestaurants);
RestaurantRouter.put("/:id/address", addRestaurantAddress);
export default RestaurantRouter;
