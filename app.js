const express = require('express');
const path = require('path');
const authRoutes = require('./routes/authRoutes');

const app = express();
const port = 3000;

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/auth', authRoutes);

// Rota GET para a página de login
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'partials', 'login.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'partials', 'register.html'));
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}/login`);
});