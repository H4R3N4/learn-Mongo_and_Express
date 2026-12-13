import { Router } from "express";
import { creer, lister } from "../controllers/etudiant.controller";

const router = Router();
router.get("/", creer);
router.post("/", creer);

export default router;