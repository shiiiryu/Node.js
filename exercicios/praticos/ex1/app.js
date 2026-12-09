const express = require('express');
const app = express();

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/sobre", (req, res) => {
    res.send('Página sobre!');
});

app.get("/contatos", (req, res) => {
    res.send('Página de contatos!');
});

app.listen(5000, () => {
    console.log('Servidor rodando na porta http://localhost:5000');
});