import type { Request, Response, NextFunction } from "express";
import { asyncHandler } from "../util/AsyncHandler";
import { Prisma } from "../../prisma";
import { ApiError } from "../util/ApiError";
import { ApiResponse } from "../util/ApiResponse";

// Controller to add an address to the database
const addAddress = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.params.id;
    const { street, city, zipCode } = req.body;
  
    try {
      // Retrieve the user
      const user = await Prisma.user.findUnique({
        where: {
          id: userId,
        },
        include: {
          Address: true,
        },
      });
  
      if (!user) {
        return res.status(404).json(new ApiError(404,'User not found'));
      }
      if (user.Address) {
        const updatedAddress = await Prisma.address.update({
          where: {
            id: user.Address.id,
          },
          data: {
            street,
            city,
            zipCode
          },
          select: {
            id: true,
            street: true,
            city: true,
            zipCode: true,
            User: true
          }
        });
  
        return res.json(new ApiResponse(200, updatedAddress, 'Address updated successfully'));
      }
  
      // If the user does not have an address, create a new one
      const newAddress = await Prisma.address.create({
        data: {
          street,
          city,
          zipCode,
          User: {
            connect: { id: userId },
          },
        },
        select: {
          id: true,
          street: true,
          city: true,
          zipCode: true,
          User: true
        }
      });
  
      return res.json(new ApiResponse(200, newAddress, 'Address added successfully'));
    } catch (error) {
      console.error('Error updating address:', error);
      return res.status(500).json(new ApiError(500,'Internal server error'));
    }
});

const addRestaurantAddress = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const restaurantId = req.params.id;
    const { street, city, zipCode } = req.body;
  
    try {
      const restaurant = await Prisma.restaurant.findUnique({
        where: {
          id: restaurantId,
        },
        include: {
          address: true,
        },
      });
  
      if (!restaurant) {
        return res.status(404).json(new ApiError(404,'Restaurant not found'));
      }
      if (restaurant.address) {
        const updatedAddress = await Prisma.address.update({
          where: {
            id: restaurant.address.id,
          },
          data: {
            street,
            city,
            zipCode
          },
          select: {
            id: true,
            street: true,
            city: true,
            zipCode: true,
            Restaurant: true
          }
        });
  
        return res.json(new ApiResponse(200, updatedAddress, 'Address updated successfully'));

      }

      const newAddress = await Prisma.address.create({
        data: {
          street,
          city,
          zipCode,
          Restaurant: {
            connect: { id: restaurantId },
          },
        },
        select: {
          id: true,
          street: true,
          city: true,
          zipCode: true,
          Restaurant: true
        }
      });
  
      return res.json(new ApiResponse(200, newAddress, 'Address added successfully'));
    } catch (error) {
      console.error('Error updating address:', error);
      return res.status(500).json(new ApiError(500,'Internal server error'));
    }
});
export { addRestaurantAddress, addAddress };