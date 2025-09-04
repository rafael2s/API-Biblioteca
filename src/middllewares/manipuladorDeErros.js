import mongoose from "mongoose";

// eslint-disable-next-line no-unused-vars
function manipuladorDeErros(erro, request, response, next) {
    console.log(erro);

    if(erro instanceof mongoose.Error.CastError){
        response.status(400).send({message: "Um ou mais dados fornecidos estão incorretos."})
    } else if(erro instanceof mongoose.Error.ValidationError){
        const mensagensErro = Object.values(erro.errors).map(erro => erro.message).join("; ");


        response.status(400).send({message: `Os seguintes erros foram encontrado ${mensagensErro}`})
    } else {
        response.status(500).send({message: "Erro interno de servidor."})
    }
}

export default manipuladorDeErros;