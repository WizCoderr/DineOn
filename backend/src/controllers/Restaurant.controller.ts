import { Prisma } from "../../prisma";
import { type Request, type Response } from "express";
import { ApiResponse } from "../util/ApiResponse";
import { ApiError } from "../util/ApiError";
// add restaurants
const addRestaurant = async (req: Request, res: Response) => {
    const data = req.body
    try {
        const restaurant = await Prisma.restaurant.create({
            data,
        });
        res.status(201).json(
            new ApiResponse(201, restaurant, "Restaurant added successfully"),
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// get all restaurants
const getAllRestaurants = async (req: Request, res: Response) => {
    try {
        const restaurants = await Prisma.restaurant.findMany();
        res.status(200).json(
            new ApiResponse(
                200,
                restaurants,
                "Restaurants fetched successfully",
            ),
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// add dishes to a restrorent



export { addRestaurant, getAllRestaurants };
