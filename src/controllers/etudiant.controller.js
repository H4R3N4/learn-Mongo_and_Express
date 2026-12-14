import Etudiant from "../models/Etudiant.js";
import mongoose from "mongoose";

const idInvalid = (id) => !mongoose.isValidObjectId(id) || !Etudiant.findById(id);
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

// GET /api/etudiant/:id
export const obtenir = async (req,res) => {
    const { id } = req.params;
    if (idInvalid(id)) return res.status(400).json({ message: "ID invalide" });

    const etudiant = await Etudiant.findById(id);
    if(!etudiant) return res.status(404).json({ message: "Etudiant introuvable" });

    res.json(etudiant);
}

// PATCH /api/etudiants/:id
export const modifier = async (req,res) => {
    const {id} = req.params;

    if(idInvalid(id)) return res.status(400).json({message: "ID invalide"});

    const etudiant = await Etudiant.findByIdAndUpdate(id,req.body,{
        new: true,
        runValidators: true,
    })

    if(!etudiant) return res.status(404).json({message:"Etudiant introuvable"});

    res.json(etudiant);
}

// DELETE /api/etudiants/:id
export const supprimer = async (req,res) => {
    const {id} = req.params;

    if(idInvalid(id)) return res.status(400).json({message: "ID invalide"});

    const etudiant = await Etudiant.findByIdAndDelete(id);

    if(!etudiant) return res.status(404).json({ message:"Etudiant introuvable" });

    res.status(204).send();
}