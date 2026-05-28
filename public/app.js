const API = 'http://localhost:3000';

// =============================================
// Trocar de aba
// =============================================
function switchTab(name) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  document.getElementById('panel-' + name).classList.add('active');
}

// =============================================
// Exibir resultado
// =============================================
function showResult(id, data, type = 'info') {
  const el = document.getElementById(id);
  el.style.display = 'block';
  el.className = 'result ' + type;
  if (typeof data === 'object') {
    el.textContent = JSON.stringify(data, null, 2);
  } else {
    el.textContent = data;
  }
}

// =============================================
// ABA 1 — Criar Parceiro
// =============================================
async function criarParceiro(event) {
  event.preventDefault();

  let coverageArea;
  try {
    coverageArea = JSON.parse(document.getElementById('coverageArea').value);
  } catch (e) {
    showResult('result-criar', '❌ O JSON da área de cobertura é inválido. Verifique o formato.', 'error');
    return;
  }

  const body = {
    id: document.getElementById('id').value.trim(),
    tradingName: document.getElementById('tradingName').value.trim(),
    ownerName: document.getElementById('ownerName').value.trim(),
    document: document.getElementById('document').value.trim(),
    address: {
      type: 'Point',
      coordinates: [
        parseFloat(document.getElementById('address-lon').value),
        parseFloat(document.getElementById('address-lat').value)
      ]
    },
    coverageArea
  };

  try {
    const res = await fetch(`${API}/partners`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    showResult('result-criar', data, res.ok ? 'success' : 'error');
    if (res.ok) document.getElementById('form-criar').reset();
  } catch (err) {
    showResult('result-criar', '❌ Não foi possível conectar ao servidor. Verifique se ele está rodando.', 'error');
  }
}

// =============================================
// ABA 2 — Buscar por ID
// =============================================
async function buscarPorId() {
  const id = document.getElementById('search-id').value.trim();
  if (!id) {
    showResult('result-buscarId', '⚠️ Informe um ID para buscar.', 'error');
    return;
  }

  try {
    const res = await fetch(`${API}/partners/${encodeURIComponent(id)}`);
    const data = await res.json();
    showResult('result-buscarId', data, res.ok ? 'success' : 'error');
  } catch (err) {
    showResult('result-buscarId', '❌ Não foi possível conectar ao servidor.', 'error');
  }
}

// =============================================
// ABA 3 — Buscar Parceiro Próximo
// =============================================
async function buscarProximo() {
  const lat = document.getElementById('search-lat').value.trim();
  const lon = document.getElementById('search-lon').value.trim();

  if (!lat || !lon) {
    showResult('result-buscarLocal', '⚠️ Informe latitude e longitude.', 'error');
    return;
  }

  try {
    const res = await fetch(`${API}/partners/search?lat=${lat}&long=${lon}`);
    const data = await res.json();
    showResult('result-buscarLocal', data, res.ok ? 'success' : 'error');
  } catch (err) {
    showResult('result-buscarLocal', '❌ Não foi possível conectar ao servidor.', 'error');
  }
}

// =============================================
// ABA 4 — Listar Todos
// =============================================
async function listarTodos() {
  try {
    const res = await fetch(`${API}/partners`);
    const data = await res.json();
    if (data.length === 0) {
      showResult('result-listar', 'Nenhum parceiro cadastrado ainda.', 'info');
    } else {
      showResult('result-listar', data, 'success');
    }
  } catch (err) {
    showResult('result-listar', '❌ Não foi possível conectar ao servidor.', 'error');
  }
}

// Carrega lista ao abrir a aba listar
document.getElementById('tab-listar').addEventListener('click', listarTodos);
