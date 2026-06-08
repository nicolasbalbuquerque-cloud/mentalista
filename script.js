// ==========================================================================
// 1. MAPEAMENTO DE ELEMENTOS DO DOM
// ==========================================================================
const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btn-chutar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const msgDica = document.getElementById("mensagem-dica");
const txtTentativas = document.getElementById("num-tentativas");

// ==========================================================================
// 2. CONFIGURAÇÕES E VARIÁVEIS DE ESTADO DO JOGO
// ==========================================================================
const MAX_TENTATIVAS = 10;
let numeroSecreto;
let tentativasRestantes;

// ==========================================================================
// 3. FUNÇÕES DE LÓGICA DO SISTEMA
// ==========================================================================

// Inicializa ou reseta todas as variáveis para um novo jogo
function iniciarJogo() {
    // Formula para gerar número inteiro entre 1 e 100 inclusive
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = MAX_TENTATIVAS;

    // Reset de interface gráfica
    txtTentativas.innerText = tentativasRestantes;
    inputPalpite.value = "";
    inputPalpite.disabled = false;
    
    msgDica.innerText = "Boa sorte! Faça o seu primeiro palpite.";
    msgDica.className = "mensagem-status"; // Reseta classes de cor

    btnChutar.classList.remove("oculto");
    btnReiniciar.classList.add("oculto");
}

// Processa o palpite do jogador ao clicar no botão
function verificarPalpite() {
    // Conversão explícita da string de entrada para número inteiro
    const palpite = parseInt(inputPalpite.value);

    // Validação de intervalo e tipo de dados inserido
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        msgDica.innerText = "⚠️ Por favor, digite um número válido entre 1 e 100.";
        msgDica.classList.add("texto-erro");
        return;
    }

    // Remove classes de erro de validação anteriores se houverem
    msgDica.classList.remove("texto-erro");

    // Decrementa o contador de tentativas
    tentativasRestantes--;
    txtTentativas.innerText = tentativasRestantes;

    // Condicionais de verificação do resultado
    if (palpite === numeroSecreto) {
        msgDica.innerText = `🎉 Você acertou! O número realmente era o ${numeroSecreto}.`;
        msgDica.classList.add("texto-sucesso");
        finalizarJogo();
    } else if (tentativasRestantes === 0) {
        msgDica.innerText = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        msgDica.classList.add("texto-erro");
        finalizarJogo();
    } else {
        // Fornece a dica direcional baseada na comparação aritmética
        if (palpite < numeroSecreto) {
            msgDica.innerText = "📈 O número secreto é MAIOR do que o seu palpite.";
        } else {
            msgDica.innerText = "📉 O número secreto é MENOR do que o seu palpite.";
        }
        // Limpa o campo automaticamente para facilitar o próximo palpite
        inputPalpite.value = "";
        inputPalpite.focus();
    }
}

// Bloqueia interações e chaveia a exibição dos botões no fim do jogo
function finalizarJogo() {
    inputPalpite.disabled = true;
    btnChutar.classList.add("oculto");
    btnReiniciar.classList.remove("oculto");
}

// ==========================================================================
// 4. ASSINATURA DE EVENTOS (LISTENERS)
// ==========================================================================
btnChutar.addEventListener("click", verificarPalpite);
btnReiniciar.addEventListener("click", iniciarJogo);

// Executa automaticamente a inicialização do escopo ao carregar a página
window.onload = iniciarJogo;