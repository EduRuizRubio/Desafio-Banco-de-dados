const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');
const { haversineDistance, pointInMultiPolygon } = require('./geo');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// POST /partners — Criar parceiro
// ============================================================
app.post('/partners', (req, res) => {
  const { id, tradingName, ownerName, document, address, coverageArea } = req.body;

  if (!id || !tradingName || !ownerName || !document || !address || !coverageArea) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }

  if (address.type !== 'Point' || !Array.isArray(address.coordinates)) {
    return res.status(400).json({ error: 'O campo address deve ser um GeoJSON Point válido.' });
  }

  if (coverageArea.type !== 'MultiPolygon' || !Array.isArray(coverageArea.coordinates)) {
    return res.status(400).json({ error: 'O campo coverageArea deve ser um GeoJSON MultiPolygon válido.' });
  }

  try {
    const partner = db.insert({ id: String(id), tradingName, ownerName, document, address, coverageArea });
    return res.status(201).json({ message: 'Parceiro criado com sucesso!', id: partner.id });
  } catch (err) {
    if (err.code === 'DUPLICATE_ID') {
      return res.status(409).json({ error: 'Já existe um parceiro com esse ID.' });
    }
    if (err.code === 'DUPLICATE_DOCUMENT') {
      return res.status(409).json({ error: 'Já existe um parceiro com esse documento (CNPJ).' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Erro interno no servidor.' });
  }
});

// ============================================================
// GET /partners/search — Buscar parceiro mais próximo
// (deve vir antes de /partners/:id para não conflitar)
// ============================================================
app.get('/partners/search', (req, res) => {
  const lat = parseFloat(req.query.lat);
  const long = parseFloat(req.query.long);

  if (isNaN(lat) || isNaN(long)) {
    return res.status(400).json({ error: 'Parâmetros lat e long são obrigatórios e devem ser números.' });
  }

  const point = [long, lat]; // GeoJSON usa [longitude, latitude]
  const allPartners = db.all();

  let closest = null;
  let minDist = Infinity;

  for (const partner of allPartners) {
    if (pointInMultiPolygon(point, partner.coverageArea)) {
      const dist = haversineDistance(point, partner.address.coordinates);
      if (dist < minDist) {
        minDist = dist;
        closest = { ...partner, distanceKm: dist.toFixed(3) };
      }
    }
  }

  if (!closest) {
    return res.status(404).json({ error: 'Nenhum parceiro encontrado para esta localização.' });
  }

  return res.json(closest);
});

// ============================================================
// GET /partners/:id — Buscar parceiro por ID
// ============================================================
app.get('/partners/:id', (req, res) => {
  const partner = db.findById(req.params.id);

  if (!partner) {
    return res.status(404).json({ error: 'Parceiro não encontrado.' });
  }

  return res.json(partner);
});

// ============================================================
// GET /partners — Listar todos
// ============================================================
app.get('/partners', (req, res) => {
  const partners = db.all().map(({ id, tradingName, ownerName, document }) => ({
    id, tradingName, ownerName, document
  }));
  return res.json(partners);
});

// ============================================================
// Iniciar servidor
// ============================================================
app.listen(PORT, () => {
  console.log(`\n✅ Servidor rodando em http://localhost:${PORT}`);
  console.log('   Pressione Ctrl+C para parar.\n');
});
