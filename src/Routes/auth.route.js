//to declare APIs

import Router from "express";
import * as authControllers from "../controllers/auth.controller.js";

const authRouter = Router();


//register endpoint
authRouter.post("/register", authControllers.register);

//login
authRouter.get("/logOut", authControllers.logOut)

//get me endpoint
authRouter.get("/getMe", authControllers.getMe)

//refreshToken endpoint
authRouter.post("/refresh-token", authControllers.refreshToken)

//logOut 
authRouter.get("/logOut", authControllers.logOut)

//logout-all
authRouter.get("/logOut-all", authControllers.logOutAll)


export default authRouter;