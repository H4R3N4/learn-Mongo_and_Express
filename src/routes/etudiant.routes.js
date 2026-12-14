import { Router } from "express";
import { creer, lister, modifier, obtenir, supprimer } from "../controllers/etudiant.controller.js";

const router = Router();
router.get("/", lister);
router.post("/", creer);
router.get("/:id", obtenir);
router.patch("/:id", modifier);
router.delete("/:id", supprimer);

export default router;