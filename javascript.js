const contatos = [];
let linhas = '';

const nomeContato = document.getElementById('nomeContato');
const numContato = document.getElementById('numContato');
const buscaContato = document.getElementById('buscaContato');
const resultadoBusca = document.getElementById('resultadoBusca');
const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', addLinha);
buscaContato.addEventListener('input', buscarContato);

function addLinha(e) {
  e.preventDefault();

  const nome = nomeContato.value.trim();
  const numero = numContato.value.trim();

  if (!nome || !numero) {
    alert("Preencha todos os campos.");
    return;
  }

  // Verifica duplicação de nome
  if (contatos.some(c => c.nome.toLowerCase() === nome.toLowerCase())) {
    alert(`O contato "${nome}" já foi inserido!`);
    return;
  }

  // Verifica duplicação de número
  if (contatos.some(c => c.numero === numero)) {
    alert(`O número "${numero}" já foi inserido!`);
    return;
  }

  // Adiciona contato
  contatos.push({ nome, numero });

  // Monta linha na tabela
  linhas += `<tr><td>${numero}</td><td>${nome}</td></tr>`;
  document.querySelector('tbody').innerHTML = linhas;

  // Limpa os campos
  nomeContato.value = '';
  numContato.value = '';
}

function buscarContato() {
  const termo = buscaContato.value.trim().toLowerCase();

  if (!termo) {
    resultadoBusca.innerHTML = '';
    return;
  }

  const resultados = contatos.filter(c => c.nome.toLowerCase().includes(termo));

  resultadoBusca.innerHTML = resultados.length
    ? resultados.map(r => `${r.nome}: ${r.numero}`).join('<br>')
    : 'Contato não encontrado.';
}
