import mongoose from "mongoose";

const livrosSchema = new mongoose.Schema({
    if: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    editora: { type: String },
    preco: { type: Number},
    paginas: { typo: Number }
}, { versionKey: false });

const livro = mongoose.model("livros", livrosSchema);

export default livro;