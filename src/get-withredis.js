import { isValidObjectId } from "mongoose";
import { redis } from "../redis.js";

export const obtenir = async (res,req)=>{
    const {id} = req.params;
    if (!isValidObjectId(id)) return res.status(400).json({"message":"Id invalide"});


    //définition du clé redis
    const cle = `etudiant:{id}`

    // verification dans redis
    try{
        enCache = redis.get(cle);
        if(enCache) return res.json(JSON.parse(enCache))
    }catch(err){
        console.log("error lors de la récupération dans redis:", err.message)
    }

    // si pas encore stocké: prendre depuis mongoose
    try{
        const etudiant = await Etudiant.findById(id).lean();
        if(!etudiant) return res.status(404).json({"message":"Etudiant introuvable"})
    }
    catch(err){
        console.error("erreur lors de la récupération mongoose:", err);
    }

    // stocké dans redi
    try{
        redis.set(cle, JSON.stringify(etudiant), {EXP: 60})
    }
    catch(e){
        console.error("erreur lors du stockage dans redis:", e.message);
    }
}