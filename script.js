const form = document.getElementById('formulario-personagem');
const campoNome = document.getElementById('campo-nome');
const mensagemStatus = document.getElementById('mensagem-status');
const resultadoPersonagem = document.getElementById('resultado-personagem');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();

    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';
    resultadoPersonagem.innerHTML = '';

    if (nome === '') {
        exibirMensagem('Digite o nome de um personagem.', 'erro');
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {
        exibirMensagem('Buscando personagem na API...', 'carregando');

        // Aguarda a resposta da API
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Não foi possível consultar a API.');
        }

        // Converte a resposta JSON em um objeto JavaScript
        const dados = await resposta.json();

        // Na pesquisa com filtros (como name), a API retorna um array direto.
        // Em consultas sem filtros, ela pode retornar os resultados dentro de "items".
        const personagens = Array.isArray(dados) ? dados : (dados.items || []);

        if (personagens.length === 0) {
            exibirMensagem('Nenhum personagem encontrado. Confira o nome e tente novamente.', 'erro');
            return;
        }

        mensagemStatus.textContent = `${personagens.length} personagem(ns) encontrado(s).`;
        mensagemStatus.className = 'mensagem sucesso';

        personagens.forEach((personagem) => {
            criarCartaoPersonagem(personagem);
        });

    } catch (erro) {
        console.error('Erro ao consultar a API:', erro);
        exibirMensagem('Falha na conexão. Verifique sua internet e tente novamente.', 'erro');
    }
});

function criarCartaoPersonagem(personagem) {
    const cartao = document.createElement('article');
    cartao.className = 'cartao-personagem';

    const imagem = document.createElement('img');
    imagem.src = personagem.image;
    imagem.alt = `Imagem de ${personagem.name}`;
    imagem.className = 'imagem-personagem';
    imagem.onerror = () => {
        imagem.style.display = 'none';
    };

    const informacoes = document.createElement('div');
    informacoes.className = 'informacoes';

    const nome = document.createElement('h3');
    nome.textContent = personagem.name || 'Nome não informado';

    const raca = document.createElement('p');
    raca.innerHTML = `<strong>Raça:</strong> ${personagem.race || 'Não informada'}`;

    const genero = document.createElement('p');
    genero.innerHTML = `<strong>Gênero:</strong> ${personagem.gender || 'Não informado'}`;

    const ki = document.createElement('p');
    ki.innerHTML = `<strong>Ki:</strong> ${personagem.ki || 'Não informado'}`;

    const kiMaximo = document.createElement('p');
    kiMaximo.innerHTML = `<strong>Ki máximo:</strong> ${personagem.maxKi || 'Não informado'}`;

    const afiliacao = document.createElement('p');
    afiliacao.innerHTML = `<strong>Afiliação:</strong> ${personagem.affiliation || 'Não informada'}`;

    const descricao = document.createElement('p');
    descricao.className = 'descricao';
    descricao.textContent = personagem.description || 'Descrição não disponível.';

    informacoes.append(nome, raca, genero, ki, kiMaximo, afiliacao, descricao);
    cartao.append(imagem, informacoes);
    resultadoPersonagem.appendChild(cartao);
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
