import { Router } from "express";
import * as userController from "../controllers/user_controller.js";
import { body } from "express-validator";
import * as authMiddleware from "../middleware/auth_middleware.js";

const router = Router();

router.get("/profile", authMiddleware.authUser, userController.profileUserController);
router.get("/all", authMiddleware.authUser, userController.getAllUsersController);
router.get('/auth/me', authMiddleware.authUser, userController.authMe);
router.get("/test", (req, res) => { res.send("User route is working") })

router.post("/register",
    body("email").isEmail().withMessage("Email must be a valid email"),
    body("password").isLength({ min: 3 }).withMessage("password should be at most characters long"),
    userController.createUserController
);
router.post("/login",
    body("email").isEmail().withMessage("Email must be a valid email"),
    body("password").isLength({ min: 3 }).withMessage("password should be at most 3 characters long"),
    userController.loginUserController
);
router.post("/logout", authMiddleware.authUser, userController.logoutUserController);


export default router;