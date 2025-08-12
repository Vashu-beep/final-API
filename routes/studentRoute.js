import express from "express";
import { handleStudent } from "../controllers/studentController.js";

const router = express.Router();

// Route without ID
router.all("/:action", handleStudent);

// Route with ID
router.all("/:action/:id", handleStudent);

export default router;
