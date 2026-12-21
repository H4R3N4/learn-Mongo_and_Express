app.put("/api/produits/:id", authentifier, async (req, res) => {

  const {id} = req.params;
  const {nom, prix, estPromotion, prixPromo} = req.body;  

  if(!mongoose.isValidateObject(id)) return res.status(400).json({"message" : "Id invalide"});

  const produit = await Produit.findByIdAndUpdate(
    req.params.id, 
    {nom, prix, estPromotion, prixPromo},
    { runValidators: true, new: true }
   );
   if(!produit) return res.status(400).json("msg","Produit non trouvé");
   
   res.status(202).json(produit);
});



app.delete("/api/produits/:id", authentifier, async (req, res) => {
  const {id} = req.params;
    const produit = await Produit.findByIdAndDelete(id);
    if (!produit) return res.status(400).json({"msg":"Produit non trouvé"});
    return res.status(200).json({"msg":"Produit effacé"})
});

app.get("/api/produits", async (req, res) => {
  const produits = await Produit.find({ nom: new RegExp(req.query.nom) });
  res.json(produits);
});