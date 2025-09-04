import livros from "../models/Livro.js";

class LivroController {
    static async listarLivros (request, response, next) {
        try {
            const listaLivros = await livros.find({}); //.find metodo do mongoose
            response.status(200).json(listaLivros);
        } catch (erro) {
            next(erro);
        }
    }

    static async listarLivroPorId (request, response, next) {
        try {
            const id = request.params.id;   
            const livroEncontrado = await livros.findById(id); //.find metodo do mongoose
            response.status(200).json(livroEncontrado);
        } catch (erro) {
            next(erro);
        }
    }

    static async cadastrarLivro (request, response, next) {
        try {
            let livro = new livros(request.body);
            const livroResultado = await livro.save();

            response.status(201).json(livroResultado.toJSON());
        } catch (erro) {
            next(erro);
        }
    }

    static async atualizarLivro (request, response, next) {
        try {
            const id = request.params.id;   
            await livros.findByIdAndUpdate(id, request.body); //.find metodo do mongoose
            response.status(200).json({ message: "Livro atualizado!" });
        } catch (erro) {
            next(erro);
        }
    }

    static async excluirLivro (request, response, next) {
        try {
            const id = request.params.id;   
            await livros.findByIdAndDelete(id); //.find metodo do mongoose
            response.status(200).json({ message: "Livro excluído com sucesso!" });
        } catch (erro) {
            next(erro);
        }
    }

    static async listarLivrosPorEditora (request, response, next) {
        try {
            const editora = request.query.editora;
            const livrosPorEditora = await livros.find({ editora: editora });
            response.status(200).json(livrosPorEditora)
        } catch (erro) {
            next(erro);
        }
    }
};

export default LivroController;