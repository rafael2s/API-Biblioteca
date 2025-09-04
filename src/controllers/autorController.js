import { autor } from "../models/Autor.js"

class AutorController {
    static async listarAutores (request, response) {
        try {
            const listaAutores = await autor.find({}); //.find metodo do mongoose
            response.status(200).json(listaAutores);
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na requisição`})
        }
    }

    static async listarAutoresPorId (request, response) {
        try {
            const id = request.params.id;   
            const autorEncontrado = await livro.findById(id); //.find metodo do mongoose
            response.status(200).json(autorEncontrado);
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na requisição do livro`})
        }
    }

    static async cadastrarAutor (request, response) {
        try {
            const novoAutor = await autor.create(request.body);
            response.status(201).json( { message: "criado com sucesso", autor: novoAutor });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
        }
    }

    static async atualizarAutor (request, response) {
        try {
            const id = request.params.id;   
            await autor.findByIdAndUpdate(id, request.body); //.find metodo do mongoose
            response.status(200).json({ message: "Autor atualizado!" });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na atualização do autor`})
        }
    }

    static async excluirAutor (request, response) {
        try {
            const id = request.params.id;   
            await livro.findByIdAndDelete(id); //.find metodo do mongoose
            response.status(200).json({ message: "Autor excluído com sucesso!" });
        } catch (erro) {
            response.status(500).json({ message: `${erro.message} - falha na exclusão do autor`})
        }
    }
};

export default AutorController;