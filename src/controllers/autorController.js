import mongoose from "mongoose";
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

    static async listarAutoresPorId (request, response) {
        try {
            const id = request.params.id;
      
            const autorResultado = await autores.findById(id);

            if(autorResultado !== null){
                response.status(200).send(autorResultado);
            } else {
          
                response.status(404).send({message: "Id do Autor não localizado."});
            }
      
          } catch (erro) {
            if(erro instanceof mongoose.Error.CastError){
                response.status(400).send({message: "Um ou mais dados fornecidos estão incorretos."})
            } else {
                response.status(500).send({message: "Erro interno de servidor."})
            }
          }
    }

    static async cadastrarAutor (request, response) {
        try {
            let autor = new autores(request.body);
      
            const autorResultado = await autor.save();
      
            response.status(201).send(autorResultado.toJSON());
          } catch (erro) {
            response.status(500).send({message: `${erro.message} - falha ao cadastrar Autor.`});
          }response
    }

    static async atualizarAutor (request, response) {
        try {
            const id = request.params.id;
       
            await autores.findByIdAndUpdate(id, {$set: request.body});
      
            response.status(200).send({message: "Autor atualizado com sucesso"});
          } catch (erro) {
            response.status(500).send({message: erro.message});
          }
    }

    static async excluirAutor (request, response) {
        try {
            const id = request.params.id;
      
            await autores.findByIdAndDelete(id);
      
            response.status(200).send({message: "Autor removido com sucesso"});
          } catch (erro) {
            res.status(500).send({message: erro.message});
          }
    }
};

export default AutorController;