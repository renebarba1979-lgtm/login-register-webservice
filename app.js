const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Importar las rutas de autenticación
const authRouter = require('./routes/auth');
app.use('/auth', authRouter);

// Ruta de prueba inicial
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
