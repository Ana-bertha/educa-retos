const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'ana2',
  password: '1234',       //  contraseña
  database: 'educa_retodb'
});
my
connection.connect((err) => {
  if (err) {
    console.error('Error de conexión:', err);
    return;
  }
  console.log('Conectado a la base de datos MySQL');
});

module.exports = connection;