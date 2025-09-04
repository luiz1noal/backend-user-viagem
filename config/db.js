const { Pool } = require("pg");

// configurações do banco
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "USER_VIAGEM",
  password: "senai",
  port: 5432,
});

module.exports = pool;
