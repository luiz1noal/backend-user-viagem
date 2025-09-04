const pool = require("../config/db");

async function getUsuarios(req, res) {
  try {
    const result = await pool.query("SELECT * FROM usuarios ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getUsuarioById(req, res) {
  const id = parseInt(req.params.id);
  try {
    const result = await pool.query("SELECT * FROM usuarios WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createUsuario(req, res) {
  const { nome, email } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *",
      [nome, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateUsuario(req, res) {
  const id = parseInt(req.params.id);
  const { nome, email } = req.body;

  try {
    // Pega o usuário atual
    const usuarioAtual = await pool.query("SELECT * FROM usuarios WHERE id = $1", [id]);
    if (usuarioAtual.rows.length === 0) {
      return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    // Mantém os valores antigos caso não sejam enviados
    const novoNome = nome || usuarioAtual.rows[0].nome;
    const novoEmail = email || usuarioAtual.rows[0].email;

    const result = await pool.query(
      "UPDATE usuarios SET nome = $1, email = $2 WHERE id = $3 RETURNING *",
      [novoNome, novoEmail, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Erro ao atualizar usuário:", err);
    res.status(500).json({ error: err.message });
  }
}


async function deleteUsuario(req, res) {
  const id = parseInt(req.params.id);
  try {
    const result = await pool.query(
      "DELETE FROM usuarios WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) return res.status(404).json({ mensagem: "Usuário não encontrado" });
    res.json({ mensagem: "Usuário deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario };


/*
const fs = require("fs");

function lerUsuarios() {
  const data = fs.readFileSync("usuarios.json", "utf8");
  return JSON.parse(data);
}

function salvarUsuarios(usuarios) {
  fs.writeFileSync("usuarios.json", JSON.stringify(usuarios, null, 2));
}

// GET todos os usuários
function getUsuarios(req, res) {
  const usuarios = lerUsuarios();
  res.json(usuarios);
}

// GET usuário por ID
function getUsuarioById(req, res) {
  const usuarios = lerUsuarios();
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado" });
  res.json(usuario);
}

// POST criar usuário
function createUsuario(req, res) {
  let usuarios = lerUsuarios();
  const novoUsuario = {
    id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
    nome: req.body.nome,
    email: req.body.email
  };
  usuarios.push(novoUsuario);
  salvarUsuarios(usuarios);
  res.status(201).json(novoUsuario);
}

// PUT atualizar usuário
function updateUsuario(req, res) {
  const usuarios = lerUsuarios();
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado" });

  usuario.nome = req.body.nome || usuario.nome;
  usuario.email = req.body.email || usuario.email;

  salvarUsuarios(usuarios);
  res.json(usuario);
}

// DELETE usuário
function deleteUsuario(req, res) {
  let usuarios = lerUsuarios();
  const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
  if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado" });

  usuarios = usuarios.filter(u => u.id !== parseInt(req.params.id));
  salvarUsuarios(usuarios);

  res.json({ mensagem: "Usuário deletado com sucesso" });
}

module.exports = { getUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario };
*/