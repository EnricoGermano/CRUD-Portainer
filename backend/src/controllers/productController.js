const Product = require('../models/Product');

exports.listarProdutos = async (req, res) => {
  try {
    const { busca, categoria } = req.query;
    const filtro = {};

    if (categoria && categoria !== 'Todas') {
      filtro.categoria = categoria;
    }

    if (busca) {
      filtro.$or = [
        { nome: { $regex: busca, $options: 'i' } },
        { descricao: { $regex: busca, $options: 'i' } }
      ];
    }

    const produtos = await Product.find(filtro).sort({ createdAt: -1 });
    res.json(produtos);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao listar produtos' });
  }
};

exports.obterProdutoPorId = async (req, res) => {
  try {
    const produto = await Product.findById(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto nao encontrado' });
    res.json(produto);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao obter produto' });
  }
};

exports.criarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco, categoria, estoque } = req.body;
    const produto = new Product({
      nome,
      descricao: descricao || '',
      preco: Number(preco),
      categoria,
      estoque: Number(estoque) || 0
    });
    await produto.save();
    res.status(201).json(produto);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro ao criar produto' });
  }
};

exports.atualizarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco, categoria, estoque } = req.body;
    const produto = await Product.findByIdAndUpdate(
      req.params.id,
      {
        nome,
        descricao,
        preco: Number(preco),
        categoria,
        estoque: Number(estoque)
      },
      { new: true }
    );
    if (!produto) return res.status(404).json({ mensagem: 'Produto nao encontrado' });
    res.json(produto);
  } catch (error) {
    res.status(400).json({ mensagem: 'Erro ao atualizar produto' });
  }
};

exports.excluirProduto = async (req, res) => {
  try {
    const produto = await Product.findByIdAndDelete(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto nao encontrado' });
    res.json({ mensagem: 'Produto excluido com sucesso' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao excluir produto' });
  }
};

exports.obterEstatisticas = async (req, res) => {
  try {
    const totalProdutos = await Product.countDocuments();
    const categorias = await Product.distinct('categoria');
    res.json({ totalProdutos, categorias });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao obter estatisticas' });
  }
};
