import { signup, login, updateProfile, checkAuth } from "../controllers/userController.js";
import { protectRoute } from "../middleware/auth.js";
import { Router } from "express";

const userRouter = Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);

userRouter.put("/update-profile", protectRoute, updateProfile);

userRouter.get("/check", protectRoute, checkAuth);

export default userRouter;