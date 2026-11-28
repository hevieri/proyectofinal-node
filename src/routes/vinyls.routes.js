import express from "express";
import {
  getVinyls,
  getVinyl,
  createVinyl,
  updateVinyl,
  deleteVinyl,
} from "../controllers/vinyls.controller.js";
import { verifyToken, isAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getVinyls);
router.get("/:id", getVinyl);
router.post("/create", verifyToken, isAdmin, createVinyl);
router.put("/:id", verifyToken, isAdmin, updateVinyl);
router.delete("/:id", verifyToken, isAdmin, deleteVinyl);

export default router;
