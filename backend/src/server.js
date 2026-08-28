const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongodb:27017/produtos_db';

app.use(cors());
app.use(express.json());

app.use('/api/produtos', productRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 });
});

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log('Erro no MongoDB:', err.message));

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
