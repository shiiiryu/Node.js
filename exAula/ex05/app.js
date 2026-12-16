const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Página inicial');
});

app.get('/sobre', (req, res) => {
    res.send('Página sobre');
});

app.get('/funcionario/:nome/:cargo', (req, res) => {
    res.send(`
        <h1>Olá ${req.params.nome} !</h1>
        <p>Seu cargo é ${req.params.cargo}</p>
        `
    );
});

app.listen(8081, () => {
    console.log('Servidor rodando!');
});