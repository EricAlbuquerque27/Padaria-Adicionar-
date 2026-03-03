const btnAcao = document.querySelector('#btn-acao');
const inputUsuario = document.querySelector('#input-usuario');
const listaDinamica = document.querySelector('#lista-dinamica');

function formatarDataHora() {
    const data = new Date();
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const horas = String(data.getHours()).padStart(2, '0');
    const minutos = String(data.getMinutes()).padStart(2, '0');
    const segundos = String(data.getSeconds()).padStart(2, '0');
    
    return `${dia}/${mes}/${ano} ${horas}:${minutos}:${segundos}`;
}

function processarClique() {
    const textoDigitado = inputUsuario.value;
    // ALGORITMO: Se estiver vazio, avisa. Se não, adiciona à lista.
    if (textoDigitado === "") {
        alert("Por favor, digita algo antes de clicar!");
    } else {
        // Limpa a mensagem de "Aguardando" no primeiro clique
        if (listaDinamica.innerHTML.includes("Aguardando")) {
            listaDinamica.innerHTML = "";
        }
        
        // Pega a data e hora atual
        const dataHora = formatarDataHora();
        
        // Adiciona o novo item à lista com data e hora
        listaDinamica.innerHTML += `
            <li>
                <span class="produto-nome">${textoDigitado}</span>
                <span class="produto-data">Adicionado em: ${dataHora}</span>
            </li>
        `;
        
        // Limpa o campo para o próximo uso
        inputUsuario.value = "";
        inputUsuario.focus(); // Coloca o cursor de volta no campo
    }
}

btnAcao.addEventListener('click', processarClique);
// BÓNUS: Permitir carregar no "Enter" para enviar
inputUsuario.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processarClique();
});