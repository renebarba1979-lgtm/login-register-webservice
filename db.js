const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'app_user',          // 👈 usuario dedicado
    password: 'Star26comina5=', // 👈 contraseña asignada
    database: 'login_db'
});

connection.connect(err => {
    if (err) {
        console.error('Error de conexión a MySQL:', err);
        return;
    }
    console.log('Conectado a MySQL con app_user');
});

module.exports = connection;
