const API_URL = '/api';

let produtosState = [];
let produtoParaExcluir = null;
let debounceTimeout = null;

const tabelaProdutosCorpo = document.getElementById('tabelaProdutosCorpo');
const loadingState = document.getElementById('loadingState');
const emptyState = document.getElementById('emptyState');
const inputBusca = document.getElementById('inputBusca');
const filtroCategoria = document.getElementById('filtroCategoria');
const btnAtualizarLista = document.getElementById('btnAtualizarLista');

const modalProduto = document.getElementById('modalProduto');
const formProduto = document.getElementById('formProduto');
const modalTitulo = document.getElementById('modalTitulo');
const btnNovoProduto = document.getElementById('btnNovoProduto');
const btnFecharModal = document.getElementById('btnFecharModal');
const btnCancelarModal = document.getElementById('btnCancelarModal');
const btnSalvarProduto = document.getElementById('btnSalvarProduto');
const btnSalvarTexto = document.getElementById('btnSalvarTexto');

const modalExcluir = document.getElementById('modalExcluir');
const nomeProdutoExcluir = document.getElementById('nomeProdutoExcluir');
const btnCancelarExclusao = document.getElementById('btnCancelarExclusao');
const btnConfirmarExclusao = document.getElementById('btnConfirmarExclusao');

const statTotalProdutos = document.getElementById('statTotalProdutos');
const statTotalCategorias = document.getElementById('statTotalCategorias');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');

const produtoIdInput = document.getElementById('produtoId');
const inputNome = document.getElementById('inputNome');
const inputCategoria = document.getElementById('inputCategoria');
const inputPreco = document.getElementById('inputPreco');
const inputEstoque = document.getElementById('inputEstoque');
const inputDescricao = document.getElementById('inputDescricao');

document.addEventListener('DOMContentLoaded', () => {
  inicializarIcones();
  carregarProdutos();
  carregarEstatisticas();
  verificarSaudeBackend();
  configurarEventos();
});

function inicializarIcones() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function configurarEventos() {
  inputBusca.addEventListener('input', () => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(carregarProdutos, 300);
  });

  filtroCategoria.addEventListener('change', carregarProdutos);

  btnAtualizarLista.addEventListener('click', () => {
    carregarProdutos();
    carregarEstatisticas();
    mostrarToast('Lista atualizada', 'info');
  });

  btnNovoProduto.addEventListener('click', abrirModalCriacao);
  btnFecharModal.addEventListener('click', fecharModalProduto);
  btnCancelarModal.addEventListener('click', fecharModalProduto);
  formProduto.addEventListener('submit', salvarProduto);

  btnCancelarExclusao.addEventListener('click', fecharModalExcluir);
  btnConfirmarExclusao.addEventListener('click', confirmarExclusao);

  window.addEventListener('click', (e) => {
    if (e.target === modalProduto) fecharModalProduto();
    if (e.target === modalExcluir) fecharModalExcluir();
  });
}

async function verificarSaudeBackend() {
  try {
    const res = await fetch(`${API_URL}/health`);
    const data = await res.json();
    if (data.conectado) {
      statusBadge.className = 'hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200';
      statusText.textContent = 'MongoDB Conectado';
    } else {
      statusBadge.className = 'hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200';
      statusText.textContent = 'Aguardando Banco';
    }
  } catch (error) {
    statusBadge.className = 'hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200';
    statusText.textContent = 'Offline';
  }
}

async function carregarEstatisticas() {
  try {
    const res = await fetch(`${API_URL}/produtos/estatisticas`);
    const stats = await res.json();
    statTotalProdutos.textContent = stats.totalProdutos || 0;
    statTotalCategorias.textContent = stats.categorias ? stats.categorias.length : 0;
    atualizarDropdownCategorias(stats.categorias || []);
  } catch (error) {
    console.error('Erro ao carregar estatisticas:', error);
  }
}

function atualizarDropdownCategorias(categorias) {
  const valorSelecionado = filtroCategoria.value;
  filtroCategoria.innerHTML = '<option value="Todas">Todas</option>';
  categorias.forEach(cat => {
    if (!cat) return;
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    if (cat === valorSelecionado) option.selected = true;
    filtroCategoria.appendChild(option);
  });
}

async function carregarProdutos() {
  loadingState.classList.remove('hidden');
  emptyState.classList.add('hidden');
  tabelaProdutosCorpo.innerHTML = '';

  try {
    const busca = inputBusca.value.trim();
    const categoria = filtroCategoria.value;
    const params = new URLSearchParams();
    if (busca) params.append('busca', busca);
    if (categoria && categoria !== 'Todas') params.append('categoria', categoria);

    const res = await fetch(`${API_URL}/produtos?${params.toString()}`);
    produtosState = await res.json();
    renderizarProdutos(produtosState);
  } catch (error) {
    mostrarToast('Falha ao carregar produtos', 'erro');
  } finally {
    loadingState.classList.add('hidden');
  }
}

function renderizarProdutos(produtos) {
  tabelaProdutosCorpo.innerHTML = '';

  if (!produtos || produtos.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  produtos.forEach(produto => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50 border-b border-slate-100 last:border-0';

    tr.innerHTML = `
      <td class="py-3 px-6">
        <div class="font-semibold text-slate-900">${escaparHTML(produto.nome)}</div>
        <div class="text-xs text-slate-500">${escaparHTML(produto.descricao || '')}</div>
      </td>
      <td class="py-3 px-6 text-slate-700">
        ${escaparHTML(produto.categoria)}
      </td>
      <td class="py-3 px-6 font-semibold text-slate-900">
        ${formatarMoeda(produto.preco)}
      </td>
      <td class="py-3 px-6 text-slate-700">
        ${produto.estoque}
      </td>
      <td class="py-3 px-6 text-right">
        <div class="inline-flex items-center gap-1">
          <button onclick="editarProduto('${produto._id}')" class="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded" title="Editar">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="abrirModalExcluir('${produto._id}', '${escaparHTML(produto.nome).replace(/'/g, "\\'")}')" class="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Excluir">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    `;

    tabelaProdutosCorpo.appendChild(tr);
  });

  inicializarIcones();
}

function abrirModalCriacao() {
  formProduto.reset();
  produtoIdInput.value = '';
  modalTitulo.textContent = 'Novo Produto';
  btnSalvarTexto.textContent = 'Cadastrar';
  modalProduto.classList.remove('hidden');
  modalProduto.classList.add('flex');
  inputNome.focus();
}

window.editarProduto = function(id) {
  const produto = produtosState.find(p => p._id === id);
  if (!produto) return;

  produtoIdInput.value = produto._id;
  inputNome.value = produto.nome;
  inputCategoria.value = produto.categoria;
  inputPreco.value = produto.preco;
  inputEstoque.value = produto.estoque;
  inputDescricao.value = produto.descricao || '';

  modalTitulo.textContent = 'Editar Produto';
  btnSalvarTexto.textContent = 'Salvar';
  modalProduto.classList.remove('hidden');
  modalProduto.classList.add('flex');
  inputNome.focus();
};

function fecharModalProduto() {
  modalProduto.classList.add('hidden');
  modalProduto.classList.remove('flex');
}

async function salvarProduto(e) {
  e.preventDefault();

  const id = produtoIdInput.value;
  const payload = {
    nome: inputNome.value.trim(),
    categoria: inputCategoria.value.trim(),
    preco: parseFloat(inputPreco.value),
    estoque: parseInt(inputEstoque.value, 10),
    descricao: inputDescricao.value.trim()
  };

  btnSalvarProduto.disabled = true;

  try {
    const url = id ? `${API_URL}/produtos/${id}` : `${API_URL}/produtos`;
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error('Erro ao salvar');

    fecharModalProduto();
    mostrarToast(id ? 'Produto atualizado' : 'Produto cadastrado', 'sucesso');
    carregarProdutos();
    carregarEstatisticas();
  } catch (error) {
    mostrarToast('Erro ao salvar produto', 'erro');
  } finally {
    btnSalvarProduto.disabled = false;
  }
}

window.abrirModalExcluir = function(id, nome) {
  produtoParaExcluir = id;
  nomeProdutoExcluir.textContent = nome;
  modalExcluir.classList.remove('hidden');
  modalExcluir.classList.add('flex');
};

function fecharModalExcluir() {
  produtoParaExcluir = null;
  modalExcluir.classList.add('hidden');
  modalExcluir.classList.remove('flex');
}

async function confirmarExclusao() {
  if (!produtoParaExcluir) return;

  btnConfirmarExclusao.disabled = true;
  try {
    const res = await fetch(`${API_URL}/produtos/${produtoParaExcluir}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao excluir');

    fecharModalExcluir();
    mostrarToast('Produto excluido', 'sucesso');
    carregarProdutos();
    carregarEstatisticas();
  } catch (error) {
    mostrarToast('Erro ao excluir produto', 'erro');
  } finally {
    btnConfirmarExclusao.disabled = false;
  }
}

function mostrarToast(mensagem, tipo = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');

  const cores = {
    sucesso: 'bg-emerald-600 text-white',
    erro: 'bg-red-600 text-white',
    info: 'bg-slate-800 text-white'
  };

  toast.className = `pointer-events-auto flex items-center px-4 py-2 rounded-lg text-sm transition-all toast-enter ${cores[tipo] || cores.info}`;
  toast.textContent = mensagem;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-leave');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor || 0);
}

function escaparHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}
