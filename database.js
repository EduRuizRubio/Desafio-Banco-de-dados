// ============================================================
// database.js — Banco de dados em arquivo JSON
// Simula um banco relacional com persistência em disco
// ============================================================

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'parceiros.json');

// Inicializa o arquivo se não existir
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ partners: [] }, null, 2));
}

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

const db = {
  // Retorna todos os parceiros
  all() {
    return readDB().partners;
  },

  // Busca por ID
  findById(id) {
    return readDB().partners.find(p => String(p.id) === String(id)) || null;
  },

  // Busca por documento (CNPJ)
  findByDocument(document) {
    return readDB().partners.find(p => p.document === document) || null;
  },

  // Insere um novo parceiro (com validações de unicidade)
  insert(partner) {
    const data = readDB();

    if (data.partners.find(p => String(p.id) === String(partner.id))) {
      throw { code: 'DUPLICATE_ID' };
    }
    if (data.partners.find(p => p.document === partner.document)) {
      throw { code: 'DUPLICATE_DOCUMENT' };
    }

    data.partners.push(partner);
    writeDB(data);
    return partner;
  }
};

module.exports = db;
