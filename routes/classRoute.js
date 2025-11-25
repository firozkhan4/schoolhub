import express from "express"
import ClassController from '../controllers/classController.js'

const router = express.Router()
const classController = new ClassController()

router.get("/", classController.getAll.bind(classController));

router.get("/:id", classController.getById.bind(classController));

router.post("/", classController.create.bind(classController));

router.put("/:id", classController.update.bind(classController));

router.delete("/:id", classController.delete.bind(classController));

router.get("/search/query", classController.search.bind(classController));

router.get("/page/:page", classController.paginated.bind(classController));

router.patch("/:id/status", classController.updateStatus.bind(classController));


export default router;

