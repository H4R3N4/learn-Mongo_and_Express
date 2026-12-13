import express from "express"
import etudiantRoutes from "./routes/etudiant.routes.js"

const app = express()

app.use(express.json())
app.use("/api/etudiants", etudiantRoutes)

app.use((err,req,res,next)=>{
    if(err.name === "ValidationError") return res.status(400).json({ message: err.message})
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
})

export default app;