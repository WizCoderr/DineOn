import { type Request, type Response } from "express";
import { ApiError } from "../util/ApiError";
import { asyncHandler } from "../util/AsyncHandler";
const stripe = require("stripe")(process.env.STRIPE_SERICE_KEY);
const paymenrt = asyncHandler(async (req: Request, res: Response) => {
    try {
        const cost  = req.body.cost;
        const paymentIntent = await stripe.paymentIntents.create({
            amount: cost,
            currency: "inr",
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.status(200).json({ paymentIntent: paymentIntent.client_secret });
    } catch (e: any) {
        res.status(400).json(new ApiError(400, e.message));
    }
});

export default paymenrt;
