import NaoEncontrado from "../erros/NaoEncontrado.js";

function manipulador404(request, response, next){
    const erro404 = new NaoEncontrado();
    next(erro404);
}

export default manipulador404;