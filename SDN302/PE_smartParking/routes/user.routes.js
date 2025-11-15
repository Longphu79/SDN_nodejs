import  { Router }  from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import { listUsers, deleteUser } from "../controllers/userController.js";

const router = Router();
router.use(authRequired, requireRole("admin")); // chỉ Admin

router.get("/", listUsers);      // 3.1
router.delete("/:id", deleteUser); // 3.2

export default router;
