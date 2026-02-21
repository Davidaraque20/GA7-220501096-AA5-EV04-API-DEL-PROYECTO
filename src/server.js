require('dotenv').config();
const app = require('./app.js');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PROMEDIO API escuchando en http://localhost:${PORT}`);
});
