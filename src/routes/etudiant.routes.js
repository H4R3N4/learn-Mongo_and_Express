import { Router } from "express";
import { creer, lister } from "../controllers/etudiant.controller.js";

const router = Router();
router.get("/", creer);
router.post("/", lister);

export default router;