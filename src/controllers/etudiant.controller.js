import Etudiant from "../models/Etudiant.js";

// POST /api/etudiant
export const creer = async (req, res) => {
    const etudiant = await Etudiant.create(req.body);
    res.status(201).json(etudiant);
}

// GET /api/etudiant
export const lister = async (req, res) => {
    const etudiants = await Etudiant.find().sort({note: -1});
    res.json(etudiants);
}
