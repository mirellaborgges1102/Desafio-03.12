import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = 3000;
const diretorioAtual = path.dirname(fileURLToPath(import.meta.url));

// Disponibiliza os arquivos HTML, CSS e JavaScript
app.use(express.static(diretorioAtual));

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
