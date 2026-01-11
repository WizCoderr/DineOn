import type { Request, Response } from 'express';
import { Prisma } from '../../prisma';
import { asyncHandler } from '../util/AsyncHandler';
import { ApiResponse } from '../util/ApiResponse';
import { ApiError } from '../util/ApiError';

const SearchController = asyncHandler(async (req: Request, res: Response) => {
    try {
        const dish = req.body.dish;
        const result = await Prisma.menuItem.findMany({
            where: {
                name: {
                    contains: dish, 
                    mode: 'insensitive'
                }
            }
        });
        res.status(200).json(new ApiResponse(200, result,'Search successful'));
    } catch (error) {
        res.status(500).json(new ApiError(500, `Error searching for dish: ${error}`));        
    }
});
export { SearchController };