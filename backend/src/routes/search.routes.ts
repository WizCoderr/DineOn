import { Router } from "express";
import { SearchController } from "../controllers/Search.controller";

const searchRoute = Router();

searchRoute.post('/search',SearchController);
export default searchRoute;