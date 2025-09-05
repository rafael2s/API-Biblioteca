import mongoose from "mongoose";
import ErroBase from "../erros/ErroBase.js"
import RequisicaoIncorreta from "../erros/RequisicaoIncorreta.js"
import ErroValidacao from "../erros/ErroValidacao.js";
import NaoEncontrado from "../erros/NaoEncontrado.js";

// eslint-disable-next-line no-unused-vars
function manipuladorDeErros(erro, request, response, next) {
    console.log(erro);

    if(erro instanceof mongoose.Error.CastError){
        new RequisicaoIncorreta().enviarResposta(response);
    } else if(erro instanceof mongoose.Error.ValidationError){
        new ErroValidacao(erro).enviarResposta(response);
    } else if(erro instanceof NaoEncontrado) {
        erro.enviarResposta(response);
    } else {
        new ErroBase().enviarResposta(response);
    
    }
}

export default manipuladorDeErros;