require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongodb:27017/produtos_db';

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  const conectado = mongoose.connection.readyState === 1;
  res.json({ status: 'OK', conectado });
});

app.use('/api/produtos', productRoutes);

app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota nao encontrada' });
});

mongoose.connect(MONGO_URI)
  .then(() => console.log('Conectado ao MongoDB com sucesso'))
  .catch(err => console.error('Erro ao conectar no MongoDB:', err.message));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor Backend rodando na porta ${PORT}`);
});
