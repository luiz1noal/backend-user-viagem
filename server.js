const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Importar rotas
const usuariosRoutes = require("./routes/usuariosRoutes");
const viagensRoutes = require("./routes/viagensRoutes");

app.use(cors());
app.use(express.json());

// Usar rotas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/viagens", viagensRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
