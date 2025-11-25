import express from 'express';
import AuthController from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();
const authController = new AuthController();

router.post('/login', authController.login.bind(authController));
router.post('/register', authController.register.bind(authController));
router.post('/verify-token', authController.verifyToken.bind(authController));
router.post('/logout', authController.logout.bind(authController));

router.post('/change-password', authenticateToken, authController.changePassword.bind(authController));
router.get('/profile', authenticateToken, authController.getProfile.bind(authController));

export default router;
