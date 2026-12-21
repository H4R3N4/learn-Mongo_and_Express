app.get("/api/users/:id/commandes", authentifier, async (req, res) => {
  const commandes = await Commande.find({ userId: req.params.id });
  res.json(commandes);
});

app.post("/api/users", async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

/*
=> je vois deux controller :

le premier est pour récupérer la liste des commandes d'un utilisateur donnée dans body: qui prend en paramètre l'id de l'utilisateur, il comprends déjà un middleware "anthentifier" qui est déjà bien pour vérifier l'appellant
le second qui permet d'ajouter un utilisateur dans la base de données.

La faille pour le second je vois en premier ne vérifie pas l'appellant: il faut utiliser un middleware pour vérifier si l'appellant a le droit d'appeller l'endpoint POST /api/user

Et pour les deux: il faut vérifier le rôle de l'appellant (P:Permission) si l'utilisateur appellant a le droit d'appeler les routes:
Correction : 
1- comparer req.user.id avec l'id en paramètre pour vérifier que l'appellant est l'utilisateur (qui liste ses commandes) sinon ajouter req.user.role === "admin" pour vérifier que l'appelant est admin
2- ajouter req.user.role === "admin" parce que seule l'admin pourrait voir la liste des utilisateur

Robustesse: Pas de try catch. dans une fonciton async, une erreur provoque une requete qui ne répond jamais.
- ajouter un try catch pour les deux

Entrée: Pas de runvalidator pour POST /users, il faut vérifier les données entrées
- Ajouter runvalidator

Données exposés (D): Il renvoies les données de l'utilisateur en dûr y compris les mot de passe, il faut limiter avec .select().

Optimise-limit: si le résultat de GET /command est très massif, l'application les renvoie tout sur la requete.
Il faut ajouter une pagination des resultats
*/

// CORRECTION:
app.get("/api/users/:id/commandes", authentifier, async (req, res) => {
    try{
        const {id} = req.params;
        if(mongoose.isValidateObject(id)) return res.status(400).json({"msg":"Id invalide"});

        if(req.user.id !== id && req.user.role !== "admin") return res.status(403).json({"msg":"Endpoint non autorisé"});

        
        const commandes = await Commande.find({ userId: req.params.id });
        res.json(commandes);
    }
    catch(err){
        next(err);
    }
    
});

app.post("/api/users", authentifier, async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});