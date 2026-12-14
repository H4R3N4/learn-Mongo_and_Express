import { Router } from "express";
import { creer, lister } from "../controllers/etudiant.controller.js";

const router = Router();
router.get("/", lister);
router.post("/", creer);

export default router;