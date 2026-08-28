const API = '/api/produtos';

let produtos = [];

const listaProdutos = document.getElementById('listaProdutos');
const modalForm = document.getElementById('modalForm');
const modalTitulo = document.getElementById('modalTitulo');
const formProduto = document.getElementById('formProduto');
const btnNovo = document.getElementById('btnNovo');
const btnFecharModal = document.getElementById('btnFecharModal');
const btnCancelarModal = document.getElementById('btnCancelarModal');

const prodId = document.getElementById('prodId');
const prodNome = document.getElementById('prodNome');
const prodCategoria = document.getElementById('prodCategoria');
const prodPreco = document.getElementById('prodPreco');
const prodEstoque = document.getElementById('prodEstoque');
const prodDescricao = document.getElementById('prodDescricao');

document.addEventListener('DOMContentLoaded', () => {
  carregarProdutos();

  btnNovo.addEventListener('click', abrirModalNovo);
  btnFecharModal.addEventListener('click', fecharModal);
  btnCancelarModal.addEventListener('click', fecharModal);
  formProduto.addEventListener('submit', salvarProduto);
});

async function carregarProdutos() {
  try {
    const res = await fetch(API);
    produtos = await res.json();
    renderizarTabela();
  } catch (err) {
    listaProdutos.innerHTML = `<tr><td colspan="5" class="py-4 text-center text-red-500">Erro ao carregar dados</td></tr>`;
  }
}

function renderizarTabela() {
  if (!produtos || produtos.length === 0) {
    listaProdutos.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-gray-500">Nenhum produto cadastrado</td></tr>`;
    return;
  }

  listaProdutos.innerHTML = produtos.map(p => `
    <tr class="hover:bg-gray-50">
      <td class="py-3 px-4">
        <div class="font-medium text-gray-900">${p.nome}</div>
        <div class="text-xs text-gray-500">${p.descricao || ''}</div>
      </td>
      <td class="py-3 px-4 text-gray-600">${p.categoria}</td>
      <td class="py-3 px-4 font-medium text-gray-900">R$ ${Number(p.preco).toFixed(2)}</td>
      <td class="py-3 px-4 text-gray-600">${p.estoque}</td>
      <td class="py-3 px-4 text-right space-x-2">
        <button onclick="editar('${p._id}')" class="text-blue-600 hover:text-blue-800 text-xs font-semibold">Editar</button>
        <button onclick="remover('${p._id}')" class="text-red-600 hover:text-red-800 text-xs font-semibold">Excluir</button>
      </td>
    </tr>
  `).join('');
}

function abrirModalNovo() {
  formProduto.reset();
  prodId.value = '';
  modalTitulo.textContent = 'Novo Produto';
  modalForm.classList.remove('hidden');
  modalForm.classList.add('flex');
}

function fecharModal() {
  modalForm.classList.add('hidden');
  modalForm.classList.remove('flex');
}

window.editar = function(id) {
  const p = produtos.find(item => item._id === id);
  if (!p) return;

  prodId.value = p._id;
  prodNome.value = p.nome;
  prodCategoria.value = p.categoria;
  prodPreco.value = p.preco;
  prodEstoque.value = p.estoque;
  prodDescricao.value = p.descricao || '';

  modalTitulo.textContent = 'Editar Produto';
  modalForm.classList.remove('hidden');
  modalForm.classList.add('flex');
};

async function salvarProduto(e) {
  e.preventDefault();

  const id = prodId.value;
  const dados = {
    nome: prodNome.value.trim(),
    categoria: prodCategoria.value.trim(),
    preco: parseFloat(prodPreco.value),
    estoque: parseInt(prodEstoque.value, 10),
    descricao: prodDescricao.value.trim()
  };

  try {
    const url = id ? `${API}/${id}` : API;
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    if (!res.ok) throw new Error('Erro ao salvar');

    fecharModal();
    carregarProdutos();
  } catch (err) {
    alert('Erro ao salvar produto');
  }
}

window.remover = async function(id) {
  if (!confirm('Deseja realmente excluir este produto?')) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao excluir');
    carregarProdutos();
  } catch (err) {
    alert('Erro ao excluir produto');
  }
};
