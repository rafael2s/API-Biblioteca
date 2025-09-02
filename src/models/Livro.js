import mongoose from "mongoose";

const livrosSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    preco: { type: Number},
    paginas: { type: Number },
    editora: { type: String }
}, { versionKey: false });

const livro = mongoose.model("livros", livrosSchema);

export default livro;