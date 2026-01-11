import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();
app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

// Routes
import userRouter from "./routes/user.routes";
import restaurantRouter from "./routes/restaurant.routes";
import orderRouter from "./routes/order.routes";
import dishRouter from "./routes/dish.routes";
import paymetRouter from "./routes/payments.routes";
import mail from "./routes/mail.routes";
import searchRoute from "./routes/search.routes";

app.use("/users", userRouter);
app.use("/restaurants", restaurantRouter);
app.use("/orders", orderRouter);
app.use("/dishes", dishRouter);
app.use('/searchDish',searchRoute);
app.use("/payments", paymetRouter);
app.use("/send", mail);
export { app };
