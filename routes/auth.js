const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../db'); // Importar conexión MySQL
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'mi_clave_secreta'; // en proyectos reales usa .env

// Registro
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashedPassword],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error al registrar usuario');
            }
            res.send('Usuario registrado correctamente en MySQL');
        }
    );
});

// Login con JWT
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE username = ?',
        [username],
        async (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error en la autenticación');
            }
            if (results.length === 0) {
                return res.status(401).send('Usuario no encontrado');
            }

            const user = results[0];
            const match = await bcrypt.compare(password, user.password);

            if (match) {
                // Generar token JWT
                const token = jwt.sign(
                    { id: user.id, username: user.username },
                    SECRET_KEY,
                    { expiresIn: '1h' }
                );
                res.json({ message: 'Autenticación satisfactoria', token });
            } else {
                res.status(401).send('Error en la autenticación');
            }
        }
    );
});

// Middleware para verificar token
function verificarToken(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).send('Token requerido');

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).send('Token inválido');
        req.user = decoded;
        next();
    });
}

// Ruta protegida: listar usuarios
router.get('/users', verificarToken, (req, res) => {
    db.query('SELECT id, username FROM users', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error al obtener usuarios');
        }
        res.json(results);
    });
});

module.exports = router;
