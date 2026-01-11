import { type Request, type Response } from "express";
import { Prisma } from "../../prisma";
import { ApiResponse } from "../util/ApiResponse";
import { ApiError } from "../util/ApiError";
import { inspect } from "bun";
const addDish = async (req: Request, res: Response) => {
    const  restaurantId = req.params.id;
    
    try {
        const dish = await Prisma.menuItem.create({
            data:{
                name: req.body.name,
                price: req.body.price,
                restaurantId: restaurantId,
            },
            include: {
                restaurant: true,
            }
        });
        res.status(201).json(
            new ApiResponse(201, dish, "Dish added successfully"),
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// see all the dishes for a restaurants 
const getAllDishes = async (req: Request, res: Response) => {
    const restaurantId  = req.params.id;
    try {
        const dishes = await Prisma.menuItem.findMany({
            where: {
                restaurantId: restaurantId,
            },
            include: {
                restaurant: true,
            },
        });
        res.status(200).json(
            new ApiResponse(200, dishes, "Dishes retrieved successfully"),
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};
export { addDish, getAllDishes}