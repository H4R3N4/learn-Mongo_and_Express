import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB connecté");

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API sur http://localhost:${port}`));