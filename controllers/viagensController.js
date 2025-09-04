const pool = require("../config/db");

// Listar todas as viagens
async function getViagens(req, res) {
  try {
    const result = await pool.query(
      `SELECT v.id, v.origem, v.destino, v.horario, v.usuario_id, u.nome AS usuario_nome
             FROM viagens v
             JOIN usuarios u ON v.usuario_id = u.id
             ORDER BY v.id`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Buscar uma viagem específica
async function getViagemById(req, res) {
  const id = parseInt(req.params.id);
  try {
    const result = await pool.query(
      `SELECT v.id, v.origem, v.destino, v.horario, v.usuario_id, u.nome AS usuario_nome
             FROM viagens v
             JOIN usuarios u ON v.usuario_id = u.id
             WHERE v.id = $1`,
      [id]
    );
    if (result.rows.length === 0) return res.status(404).json({ mensagem: "Viagem não encontrada" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Criar uma nova viagem
async function createViagem(req, res) {
  const { usuario_id, origem, destino, horario } = req.body;
  try {
    // Verifica se o usuário existe
    const usuario = await pool.query("SELECT * FROM usuarios WHERE id = $1", [usuario_id]);
    if (usuario.rows.length === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });

    const result = await pool.query(
      "INSERT INTO viagens (usuario_id, origem, destino, horario) VALUES ($1, $2, $3, $4) RETURNING *",
      [usuario_id, origem, destino, horario]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Atualizar uma viagem
async function updateViagem(req, res) {
  const id = parseInt(req.params.id);
  const { origem, destino, horario } = req.body;
  try {
    // Pega a viagem atual
    const viagemAtual = await pool.query("SELECT * FROM viagens WHERE id = $1", [id]);
    if (viagemAtual.rows.length === 0) {
      return res.status(404).json({ mensagem: "Viagem não encontrada" });
    }

    // Mantém os valores antigos caso não sejam enviados
    const novaOrigem = origem || viagemAtual.rows[0].origem;
    const novoDestino = destino || viagemAtual.rows[0].destino;
    const novoHorario = horario || viagemAtual.rows[0].horario;

    const result = await pool.query(
      "UPDATE viagens SET origem = $1, destino = $2, horario = $3 WHERE id = $4 RETURNING *",
      [novaOrigem, novoDestino, novoHorario, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ mensagem: "Viagem não encontrada" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Deletar uma viagem
async function deleteViagem(req, res) {
  const id = parseInt(req.params.id);
  try {
    const result = await pool.query("DELETE FROM viagens WHERE id = $1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ mensagem: "Viagem não encontrada" });
    res.json({ mensagem: "Viagem deletada com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getViagens, getViagemById, createViagem, updateViagem, deleteViagem };


/*
const fs = require("fs");

function lerViagens() {
  const data = fs.readFileSync("viagens.json", "utf8");
  return JSON.parse(data);
}

function salvarViagens(viagens) {
  fs.writeFileSync("viagens.json", JSON.stringify(viagens, null, 2));
}

// Para validar usuários
function lerUsuarios() {
  const data = fs.readFileSync("usuarios.json", "utf8");
  return JSON.parse(data);
}

// GET todas as viagens
function getViagens(req, res) {
  const viagens = lerViagens();
  res.json(viagens);
}

// GET viagem por ID
function getViagemById(req, res) {
  const viagens = lerViagens();
  const viagem = viagens.find(v => v.id === parseInt(req.params.id));
  if (!viagem) return res.status(404).json({ mensagem: "Viagem não encontrada" });
  res.json(viagem);
}

// POST criar viagem
function createViagem(req, res) {
  let viagens = lerViagens();
  const usuarios = lerUsuarios();

  const usuario = usuarios.find(u => u.id === parseInt(req.body.usuarioId));
  if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado" });

  const novaViagem = {
    id: viagens.length > 0 ? viagens[viagens.length - 1].id + 1 : 1,
    usuarioId: req.body.usuarioId,
    origem: req.body.origem,
    destino: req.body.destino,
    horario: req.body.horario
  };

  viagens.push(novaViagem);
  salvarViagens(viagens);

  res.status(201).json(novaViagem);
}

// PUT atualizar viagem
function updateViagem(req, res) {
  const viagens = lerViagens();
  const viagem = viagens.find(v => v.id === parseInt(req.params.id));
  if (!viagem) return res.status(404).json({ mensagem: "Viagem não encontrada" });

  viagem.origem = req.body.origem || viagem.origem;
  viagem.destino = req.body.destino || viagem.destino;
  viagem.horario = req.body.horario || viagem.horario;

  salvarViagens(viagens);
  res.json(viagem);
}

// DELETE viagem
function deleteViagem(req, res) {
  let viagens = lerViagens();
  const viagem = viagens.find(v => v.id === parseInt(req.params.id));
  if (!viagem) return res.status(404).json({ mensagem: "Viagem não encontrada" });

  viagens = viagens.filter(v => v.id !== parseInt(req.params.id));
  salvarViagens(viagens);

  res.json({ mensagem: "Viagem removida com sucesso" });
}

module.exports = { getViagens, getViagemById, createViagem, updateViagem, deleteViagem };
*/