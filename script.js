const perguntas = [
    {
        pergunta: "Qual é a capital do Brasil?",
        opcoes: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
        respostaCorreta: "Brasília"
    },
    {
        pergunta: "Quanto é 8 x 7?",
        opcoes: ["54", "56", "64", "58"],
        respostaCorreta: "56"
    },
    {
        pergunta: "Qual linguagem usamos para estilizar sites?",
        opcoes: ["HTML", "Python", "CSS", "PHP"],
        respostaCorreta: "CSS"
    },
    {
        pergunta: "Qual planeta é conhecido como Planeta Vermelho?",
        opcoes: ["Terra", "Júpiter", "Marte", "Saturno"],
        respostaCorreta: "Marte"
    },
    {
        pergunta: "Quantas vezes o Real Madrid foi campeão Mundial'?",
        opcoes: ["10", "7", "15", "9"],
        respostaCorreta: "9"
    },
    {
        pergunta: "Quem criou o sistema operacional Windows?",
        opcoes: ["Apple", "Google", "Microsoft", "IBM"],
        respostaCorreta: "Microsoft"
    },
    {
        pergunta: "Quantos segundos há em uma hora?",
        opcoes: ["3600", "600", "1800", "7200"],
        respostaCorreta: "3600"
    },
    {
        pergunta: "Quem pintou a Mona Lisa?",
        opcoes: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"],
        respostaCorreta: "Leonardo da Vinci"
    },
    {
        pergunta: "Qual é a fórmula da água?",
        opcoes: ["CO2", "H2O", "NaCl", "O2"],
        respostaCorreta: "H2O"
    },
    {
        pergunta: "Quantos gols CR7 tem na carreira?",
        opcoes: ["940", "938", "939", "944"],
        respostaCorreta: "939"
    }
];

let indiceAtual = 0;
let pontuacao = 0;

const perguntaElemento = document.getElementById("pergunta");
const opcoesElemento = document.getElementById("opcoes");
const resultado = document.getElementById("resultado");
const pontuacaoFinal = document.getElementById("pontuacaoFinal");
// Recupera o avatar salvo no localStorage
const avatarEmoji = localStorage.getItem("personagemAvatar");

// Atualiza o conteúdo do avatar, se houver
const avatarDiv = document.getElementById("avatar");
if (avatarDiv && avatarEmoji) {
    avatarDiv.innerText = avatarEmoji;
}

// script para inicio.html
document.addEventListener("DOMContentLoaded", () => {
    const confirmarBtn = document.getElementById('confirmarBtn');
  
    if (confirmarBtn) {
      confirmarBtn.addEventListener('click', () => {
        const nome = document.getElementById('nomePersonagem').value.trim();
        const avatarSelecionado = document.querySelector('input[name="avatar"]:checked');
  
        if (nome === "" || !avatarSelecionado) {
          alert("Por favor, digite um nome e selecione um avatar.");
          return;
        }
  
        const avatar = avatarSelecionado.value;
  
        localStorage.setItem("nomePersonagem", nome);
        localStorage.setItem("avatarPersonagem", avatar);
  
        // Redireciona para o quiz
        window.location.href = "quiz.html";
      });
    }
  
    // script para quiz.html
    const avatarDiv = document.getElementById("avatar");
    const nomeDiv = document.getElementById("nome-personagem");
  
    if (avatarDiv && nomeDiv) {
      const avatar = localStorage.getItem("avatarPersonagem") || "🤖";
      const nome = localStorage.getItem("nomePersonagem") || "Herói";
  
      avatarDiv.textContent = avatar;
      nomeDiv.textContent = nome;
    }
  });
  



function mostrarPergunta() {
    const atual = perguntas[indiceAtual];
    perguntaElemento.textContent = atual.pergunta;
    opcoesElemento.innerHTML = "";

    atual.opcoes.forEach(opcao => {
        const btn = document.createElement("button");
        btn.textContent = opcao;
        btn.onclick = () => verificarResposta(btn, opcao);
        opcoesElemento.appendChild(btn);
    });
}

function verificarResposta(botaoSelecionado, opcaoSelecionada) {
    const correta = perguntas[indiceAtual].respostaCorreta;

    // Desativa todos os botões
    Array.from(opcoesElemento.children).forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correta) {
            btn.style.backgroundColor = "green";
        } else if (btn === botaoSelecionado) {
            btn.style.backgroundColor = "red";
        }
    });

    function confirmarPersonagem() {
        const nome = document.getElementById("nome").value;
        const avatarSelecionado = document.querySelector('input[name="avatar"]:checked');
    
        if (!nome || !avatarSelecionado) {
            alert("Por favor, preencha o nome e escolha um avatar.");
            return;
        }
    
        // Pega o valor do avatar escolhido (emoji)
        const avatarEmoji = avatarSelecionado.value;
    
        // Salva nome e avatar no localStorage
        localStorage.setItem("personagemNome", nome);
        localStorage.setItem("personagemAvatar", avatarEmoji);
    
        // Redireciona para a página do jogo
        window.location.href = "index.html";
    }
    

    if (opcaoSelecionada === correta) {
        pontuacao += 100;
    }

    // Aguarda 1,5 segundos antes de ir para a próxima
    setTimeout(() => {
        indiceAtual++;
        if (indiceAtual < perguntas.length) {
            mostrarPergunta();
        } else {
            finalizarJogo();
        }
    }, 1500);
}

function finalizarJogo() {
    localStorage.setItem("pontuacao", pontuacao);
    window.location.href = "final.html";
}

// Início automático
mostrarPergunta();
