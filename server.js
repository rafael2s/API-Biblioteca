// import http from "http";
import "dotenv/config"
import app from "./src/app.js";

const PORT = 3000;

// const rotas = {
//     "/": "Curso de Express API",
//     "/livros": "Entrei na rota livros",
//     "/autores": "Entrei na rota autores"
// };

// const server = http.createServer((request, response) => {
//     response.writeHead(200, { "Content-Type": "text/plan" });
//     response.end(rotas[request.url]);
// });

// server.listen(PORT, () => {
//     console.log("Servidor escutando!")
// });

app.listen(PORT, () => {
    console.log("Servidor escutando!")
});
