import { Prisma } from "../../prisma";
import { type Request, type Response } from "express";
import { v4 as uuid4 } from "uuid";
import { ApiResponse } from "../util/ApiResponse";
import { ApiError } from "../util/ApiError";
// add orders
const addOrder = async (req: Request, res: Response) => {
    const data = req.body
    try {
        const order = await Prisma.order.create({
            data,
        });
        res.status(201).json(
            new ApiResponse(201, order, "Order added successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// get all orders
const getAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await Prisma.order.findMany();
        res.status(200).json(
            new ApiResponse(200, orders, "Orders fetched successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// get order by userId
const getOrderByUserId = async (req: Request, res: Response) => {
    const { userId } = req.params;
    try {
        const orders = await Prisma.order.findMany({
            where: {
                userId,
            },
        });
        res.status(200).json(
            new ApiResponse(200, orders, "Orders fetched successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// get order by restaurantId

const getOrderByRestaurantId = async (req: Request, res: Response) => {
    const { restaurantId } = req.params;
    try {
        const orders = await Prisma.order.findMany({
            where: {
                restaurantId,
            },
        });
        res.status(200).json(
            new ApiResponse(200, orders, "Orders fetched successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// update order status
const updateOrderStatus = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const order = await Prisma.order.update({
            where: {
                id,
            },
            data: {
                status,
            },
        });
        res.status(200).json(
            new ApiResponse(200, order, "Order status updated successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

// delete order
const deleteOrder = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const order = await Prisma.order.delete({
            where: {
                id,
            },
        });
        res.status(200).json(
            new ApiResponse(200, order, "Order deleted successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiError(500, "Something went wrong"));
    }
};

export {
    addOrder,
    getAllOrders,
    getOrderByUserId,
    getOrderByRestaurantId,
    updateOrderStatus,
    deleteOrder,
};
