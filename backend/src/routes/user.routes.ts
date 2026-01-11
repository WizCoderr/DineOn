import express from 'express';
import { handleUserAuth,getUser} from '../controllers/User.Controller';
import {addAddress} from '../controllers/Adress.controller';
const userRouter = express.Router();

userRouter.post('/login', handleUserAuth);
userRouter.get('/getUser/:id', getUser);
userRouter.put('/:id/address', addAddress);

export default userRouter;