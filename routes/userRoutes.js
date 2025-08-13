import express from "express";
import { getAllUsers, getUserById } from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);        


// router.get('/users/:id', getUserById);
router.get("/:id", getUserById);

export default router;
