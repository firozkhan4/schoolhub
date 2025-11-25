import express from "express";
import SchoolController from "../controllers/schoolController.js";

const router = express.Router();

const schoolController = new SchoolController();

router.post("/", schoolController.create)
router.get("/", schoolController.getAll)


export default router;
