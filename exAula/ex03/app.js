import http from 'http';

http.createServer(function(req, res) {
    res.end("Olá, mundo! Bem-vindo ao meu servidor HTTP!");
}).listen(5000, 'localhost');

console.log(`O servidor está rodando!`);
// localhost:5000