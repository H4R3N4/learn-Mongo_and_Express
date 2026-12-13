import mongoose from "mongoose";

const etudiantSchema = new mongoose.Schema(
    {
        nom: {
            type: String,
            required: true,
            trim: true,
        },
        age: {
            type: Number,
            min: 0
        },
        note: {
            type: Number,
            min: 0,
            max: 20
        }
    },
    {
        timestamps: true
    }
)

export default mongoose.model("Etudiant", etudiantSchema);