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
    `);
});

app.get('/blog/:empresa', (req, res) => {
    try {
        console.log('Página carregada com sucesso!');
        res.send(`
            <h1>Blog da empresa ${req.params.empresa}</h1>
            <p>Bem vindo ao blog da empresa!</p>
        `);
    } catch (error) {
        console.error(
            '[Ocorreu um erro ao carregar a página]' + error.message
        );
        res.send(`
            <h1>ERRO</h1>
            <p>Ocorreu um erro ao carregar a página, tente novamente!</p>    
        `)
    }
});

app.listen(8081, () => {
    console.log('Servidor rodando!');
});