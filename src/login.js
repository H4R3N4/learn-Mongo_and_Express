import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

app.post("/login",loginLimiter, async (req, res, next) => {
    try{
        const {email, password} = req.body;

        if(typeof email !== "string" || typeof password !== "string") return res.status(400).json({"message":"Email et mot de passe invalide"});

        const user = await User.findOne({ email }).select("+password");

        const success = user && bcrypt.compare(password, user.password);

        if(!success) return res.status(401).json({"message":"Identifiants incorrects"});

        const token = jwt.sign(
            {id: user.id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_TTL},
        )

        res.json({
            token,
            user: { id: user._id, nom: user.nom, prenom: user.prenom},
        });
    }
    catch(err){
        next(err);
    }

});