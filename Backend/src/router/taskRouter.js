import express from "express";
import taskControllers from "../controllers/tasksControllers.js";

const router = express.Router();

router.get("/", taskControllers.getAll);
router.get("/:id", taskControllers.getTaskId);
router.post("/", taskControllers.create);
router.put("/:id", taskControllers.update);
router.delete("/:id", taskControllers.delete);
router.put("/:id/status", taskControllers.changeStatus);

export default router;