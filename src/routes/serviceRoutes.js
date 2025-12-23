import { Router } from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  create,
  getMine,
  update,
  remove,
} from "../controllers/serviceController.js";

const router = Router();

router.use(protect);

router.post("/", create);
router.get("/", getMine);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;
