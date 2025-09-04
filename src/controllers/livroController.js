import { autor } from "../models/Autor.js";
import livro from "../models/Livro.js"

class LivroController {
    static async listarLivros (request, response) {
        try {
            const listaLivros = await livro.find({}); //.find metodo do mongoose
            response.status(200).json(listaLivros);
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na requisição`})
        }
    }

    static async listarLivroPorId (request, response) {
        try {
            const id = request.params.id;   
            const livroEncontrado = await livro.findById(id); //.find metodo do mongoose
            response.status(200).json(livroEncontrado);
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na requisição do livro`})
        }
    }

    static async cadastrarLivro (request, response) {
        const novoLivro = request.body;
        try {
            const autorEncontrado = await autor.findById(novoLivro.autor);
            const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc }}
            const livroCriado = await livro.create(livroCompleto);
            response.status(201).json( { message: "criado com sucesso", livro: novoLivro });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
        }
    }

    static async atualizarLivro (request, response) {
        try {
            const id = request.params.id;   
            await livro.findByIdAndUpdate(id, request.body); //.find metodo do mongoose
            response.status(200).json({ message: "Livro atualizado!" });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na atualização do livro`})
        }
    }

    static async excluirLivro (request, response) {
        try {
            const id = request.params.id;   
            await livro.findByIdAndDelete(id); //.find metodo do mongoose
            response.status(200).json({ message: "Livro excluído com sucesso!" });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na exclusão do livro`})
        }
    }

    static async listarLivrosPorEditora (request, response) {
        const editora = request.query.editora;

        try {
            const livrosPorEditora = await livro.find({ editora: editora });
            response.status(200).json(livrosPorEditora)
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na busca`})
        }
    }
};

export default LivroController;