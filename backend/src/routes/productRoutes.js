const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/estatisticas', productController.obterEstatisticas);
router.get('/', productController.listarProdutos);
router.get('/:id', productController.obterProdutoPorId);
router.post('/', productController.criarProduto);
router.put('/:id', productController.atualizarProduto);
router.delete('/:id', productController.excluirProduto);

module.exports = router;
