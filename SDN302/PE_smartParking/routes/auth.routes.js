import  { Router } from "express";
import { register, login } from "../controllers/authController.js";
const router = Router();

router.post("/register", register); // role mặc định = driver
router.post("/login", login);       // trả JWT có role

export default router;
