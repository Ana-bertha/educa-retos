const express = require('express');
const db = require('./database/connection');
const app = express();
const PORT = 3000;
  
app.use(express.json());

 const cors = require('cors');
 app.use(cors());

 const retosRoutes = require('./routes/retos');
app.use('/api/retos', retosRoutes);

app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

app.listen(PORT, () => {
  console.log('Servidor escuchando en http://localhost:${PORT}');
});