const Product = require('../models/Product');

exports.listar = async (req, res) => {
  try {
    const { busca, categoria } = req.query;
    const query = {};

    if (categoria && categoria !== 'Todas') {
      query.categoria = categoria;
    }

    if (busca) {
      query.$or = [
        { nome: new RegExp(busca, 'i') },
        { descricao: new RegExp(busca, 'i') }
      ];
    }

    const produtos = await Product.find(query).sort({ createdAt: -1 });
    res.json(produtos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obterPorId = async (req, res) => {
  try {
    const produto = await Product.findById(req.params.id);
    if (!produto) return res.status(404).json({ error: 'Produto nao encontrado' });
    res.json(produto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const { nome, categoria, preco, estoque, descricao } = req.body;
    if (!nome || !categoria || preco === undefined) {
      return res.status(400).json({ error: 'Preencha os campos obrigatorios' });
    }

    const produto = new Product({
      nome,
      categoria,
      preco: Number(preco),
      estoque: Number(estoque) || 0,
      descricao: descricao || ''
    });

    await produto.save();
    res.status(201).json(produto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { nome, categoria, preco, estoque, descricao } = req.body;
    const produto = await Product.findByIdAndUpdate(
      req.params.id,
      {
        nome,
        categoria,
        preco: Number(preco),
        estoque: Number(estoque) || 0,
        descricao: descricao || ''
      },
      { new: true }
    );

    if (!produto) return res.status(404).json({ error: 'Produto nao encontrado' });
    res.json(produto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.excluir = async (req, res) => {
  try {
    const produto = await Product.findByIdAndDelete(req.params.id);
    if (!produto) return res.status(404).json({ error: 'Produto nao encontrado' });
    res.json({ message: 'Produto removido com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.categorias = async (req, res) => {
  try {
    const categorias = await Product.distinct('categoria');
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
