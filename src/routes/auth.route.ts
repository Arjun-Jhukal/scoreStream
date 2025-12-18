import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { loginValidator, registerValidator } from "../validators/auth.validator";

const router = Router();

// Group: Auth
router.post("/register", registerValidator, (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Register a new user'
        #swagger.description = 'Creates a new user account.'
    */
    authController.register(req, res);
});

router.post("/login", loginValidator, (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Login user'
    */
    authController.login(req, res);
});

router.post("/send-otp", (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Send OTP'
    */
    authController.sendEmailOtp(req, res);
});
router.post("/verify-otp", (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Verify OTP'
    */
    authController.verifyEmailOtp(req, res);
});
router.post("/refresh-token", (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Refresh Token'
    */
    authController.refreshAccessToken(req, res);
});
router.post("/logout",  (req, res) => {
    /* #swagger.tags = ['Auth']
        #swagger.summary = 'Logout user'
    */
    authController.logout(req, res);
});

export default router;