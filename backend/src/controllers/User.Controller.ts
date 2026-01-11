import { type NextFunction, type Request, type Response } from "express";
import { Prisma } from "../../prisma/index.ts";
import { ApiError } from "../util/ApiError";
import { ApiResponse } from "../util/ApiResponse.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const handleUserAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { email, password } = req.body;

    try {
        let user = {};
        const oldUser = await Prisma.user.findUnique({
            where: {
                email,
            },
        });
        let UserId = '';
        if (oldUser) {
            user = oldUser
            UserId = oldUser.id;
        }else{
            const newUser = await Prisma.user.create({
                data: {
                    
                    ...req.body,
                    password: bcrypt.hashSync(password, 10),
                },
            });
            user = newUser;
            UserId = newUser.id;
        }
        let data = {
            time: Date(),
            userId: UserId,
        };

        const token = jwt.sign(data, process.env.JWT_SECRET_KEY||'');
        return res.status(200).json(new ApiResponse(200,{acccess_token:token,user:user}, "User logged in"));
    } catch (error) {
        console.log(error);
        
        return res.json(new ApiError(500, "Internal server error"));
    }
};

const getUser = async (req: Request, res: Response, next: NextFunction) => {
    const id  = req.params.id;
    const user = await Prisma.user.findUnique({
        where:{
            id:id
        },
        include:{
            address:true
        }
    });

    if (!user) {
        return next(new ApiError(404, "User not found"));
    }

    res.status(200).json(new ApiResponse(200, user, "User found successfully"));
};

// export the functions
export { handleUserAuth, getUser };
