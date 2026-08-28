const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    descricao: { type: String, default: '' },
    preco: { type: Number, required: true },
    categoria: { type: String, required: true },
    estoque: { type: Number, default: 0 }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Product', ProductSchema);
