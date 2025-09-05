import NaoEncontrado from "../erros/NaoEncontrado.js";
import livros from "../models/Livro.js";

class LivroController {
    static async listarLivros (request, response, next) {
        try {
            //throw new Error();
            const livrosResultado = await livros.find().populate("autor").exec();
            response.status(200).json(livrosResultado);
        } catch (erro) {
            next(erro);
        }
    }

    static async listarLivroPorId (request, response, next) {
        try {
            const id = request.params.id;   

            const livrosResultado = await livros.findById(id).populate("autor", "nome").exec();
            
            if(livrosResultado !== null){
                response.status(200).json(livrosResultado);
            } else {
                next(new NaoEncontrado("Id do livro não localizado."))
            }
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
            const livroResultado = await livros.findByIdAndUpdate(id, request.body); //.find metodo do mongoose
            
            if(livroResultado !== null){
                response.status(200).json({ message: "Livro atualizado!" });
            } else {
                next(new NaoEncontrado("Id do livro não localizado."))
            }
        } catch (erro) {
            next(erro);
        }
    }

    static async excluirLivro (request, response, next) {
        try {
            const id = request.params.id;   
            const livroResultado = await livros.findByIdAndDelete(id); //.find metodo do mongoose
            
            if(livroResultado !== null){
                response.status(200).json({ message: "Livro excluído com sucesso!" });
            } else {
                next(new NaoEncontrado("Id do livro não localizado."))
            }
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