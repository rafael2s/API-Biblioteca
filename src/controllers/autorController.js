import NaoEncontrado from "../erros/NaoEncontrado.js";
import autores from "../models/Autor.js"


class AutorController {
    static listarAutores = async (request, response) => {
        try {
           const autoresResultado = await autores.find();
    
           response.status(200).json(autoresResultado);
        } catch (erro) {
            response.status(500).json({ message: "Erro interno no servidor" });
        }
    }

    static async listarAutoresPorId (request, response, next) {
        try {
            const id = request.params.id;
      
            const autorResultado = await autores.findById(id);

            if(autorResultado !== null){
                response.status(200).send(autorResultado);
            } else {
          
                next(new NaoEncontrado("Id do Autor não localizado."));
            }
      
          } catch (erro) {
            next(erro);
          }
    }

    static async cadastrarAutor (request, response, next) {
        try {
            let autor = new autores(request.body);
      
            const autorResultado = await autor.save();
      
            response.status(201).send(autorResultado.toJSON());
          } catch (erro) {
            next(erro);
          }
    }

    static async atualizarAutor (request, response, next) {
        try {
            const id = request.params.id;
       
            const autorResultado = await autores.findByIdAndUpdate(id, {$set: request.body});

            if (autorResultado !== null){
              response.status(200).send({message: "Autor atualizado com sucesso"});
            } else {
              next(new NaoEncontrado("Id do Autor não localizao."))
            }

          } catch (erro) {
            next(erro);
          }
    }

    static async excluirAutor (request, response, next) {
        try {
            const id = request.params.id;
      
            const autorResultado = await autores.findByIdAndDelete(id);

            if(autorResultado !== null){
              response.status(200).send({message: "Autor removido com sucesso"});
            } else {
              next(new NaoEncontrado("Id do Autor não localizado."))
            }
          } catch (erro) {
            next(erro);
          }
    }
};

export default AutorController;