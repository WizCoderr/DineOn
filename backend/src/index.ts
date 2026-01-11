import dotenv from "dotenv";
import { app } from "./app.js";
dotenv.config({
    path: "./.env",
});

app.get("/", (req, res) => {
    res.send({
        message: "Hello World",
    });
});
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log("server is running on port 8000");
});
