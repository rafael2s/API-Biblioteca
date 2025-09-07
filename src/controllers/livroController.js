import NaoEncontrado from "../erros/NaoEncontrado.js";
import { autores, livros } from "../models/index.js";

class LivroController {
    static async listarLivros (request, response, next) {
        try {
            const buscaLivros = livros.find();

            request.resultado = buscaLivros;

            next();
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
    };

    static listarLivrosPorFiltro (request, response, next) {
        try {
            const busca = processaBusca(request.query);

            if(busca !== null) {
                const livrosResultado = livros.find(busca).populate("autor");

                request.resultado = livrosResultado;

                next();
            } else {
                response.status(200).send([]);
            }
        } catch (erro) {
            next(erro);
        }
    };
}

async function processaBusca(parametros){
    const { editora , titulo, minPaginas, maxPaginas, nomeAutor } = parametros;
            
    let busca = {};
    
    if(editora) busca.editora = editora;
    if(titulo) busca.titulo = { $regex: titulo, $options: "i" };

    if(minPaginas || maxPaginas) busca.numeroPaginas = {};

    //gte = Greater Than or Equal = maior ou igual que... (operador do mongoDB)
    if(minPaginas) busca.numeroPaginas.$gte = minPaginas;
    // lte = Less Than or Equal = Menor ou mais que... (operador do mongoDB)
    if(maxPaginas) busca.numeroPaginas.$lte = maxPaginas;

    if(nomeAutor) {
        const autor = await autores.findOne({ nome: nomeAutor });

        if(autor !== null) {   
            busca.autor = autor._id;

        } else {
            busca = null;
        }

    }

    return busca;
}

export default LivroController;