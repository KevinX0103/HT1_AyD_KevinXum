const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hoja de Trabajo 1 - AYD1', endpoint: '/api/info' });
});

app.get('/api/info', (req, res) => {
  res.json({
    nombre: 'Kevin',
    cancionFavorita: 'Unforgettable - French Montana ft. Swae Lee',
    version: '1.0.0'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
