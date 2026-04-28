/* ================================================================
   localizacao-api.js — API de localização da Casa de Chá (Brasília)
   Usa serviços públicos gratuitos (sem chave):
   - Nominatim (OpenStreetMap) para geocoding reverso/direto
   - OSRM público para cálculo de rota
   - Fórmula de Haversine para distância em linha reta
   Expõe window.CdCLocalAPI
   ================================================================ */
(function () {
  'use strict';

  // ---- Dados oficiais da casa (fictícios, demonstração) ----
  const CASA = {
    nome: 'Casa de Chá — Brasília',
    endereco: 'SCLN 308, Bloco B, Loja 12 — Asa Norte, Brasília-DF',
    cep: '70747-520',
    telefone: '(61) 3327-0000',
    horario: {
      seg: 'Fechado',
      ter: '14:00 – 22:00',
      qua: '14:00 – 22:00',
      qui: '14:00 – 22:00',
      sex: '14:00 – 23:00',
      sab: '11:00 – 23:00',
      dom: '11:00 – 20:00'
    },
    coords: { lat: -15.76340, lng: -47.88380 } // ponto na Asa Norte
  };

  // ---- Utilidades ----
  const toRad = (d) => (d * Math.PI) / 180;

  function haversineKm(a, b) {
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }

  // ---- Endpoints simulados (Promise) ----
  // GET /api/localizacao  → dados fixos da casa
  function getLocalizacao() {
    return Promise.resolve({ ok: true, data: CASA });
  }

  // GET /api/horario-aberto → boolean
  function estaAberto(date = new Date()) {
    const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
    const h = CASA.horario[dias[date.getDay()]];
    if (!h || h === 'Fechado') return Promise.resolve({ ok: true, aberto: false, horario: h });
    const [ini, fim] = h.split(' – ').map(s => s.trim().split(':').map(Number));
    const m = date.getHours() * 60 + date.getMinutes();
    const aberto = m >= ini[0] * 60 + ini[1] && m <= fim[0] * 60 + fim[1];
    return Promise.resolve({ ok: true, aberto, horario: h });
  }

  // GET /api/geolocalizar-usuario → coords do navegador
  function geolocalizarUsuario(opts = {}) {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve({ ok: false, error: 'Geolocalização não suportada neste navegador' });
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({
          ok: true,
          coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          accuracy: pos.coords.accuracy
        }),
        (err) => resolve({ ok: false, error: err.message || 'Permissão negada' }),
        { enableHighAccuracy: true, timeout: 10000, ...opts }
      );
    });
  }

  // GET /api/distancia?lat=&lng= → linha reta em km
  function calcularDistancia(origem) {
    if (!origem || typeof origem.lat !== 'number') {
      return Promise.resolve({ ok: false, error: 'Coordenadas inválidas' });
    }
    return Promise.resolve({
      ok: true,
      km: +haversineKm(origem, CASA.coords).toFixed(2),
      destino: CASA.coords
    });
  }

  // GET /api/rota?lat=&lng= → rota real via OSRM (carro)
  async function calcularRota(origem, perfil = 'driving') {
    try {
      if (!origem || typeof origem.lat !== 'number') {
        return { ok: false, error: 'Coordenadas inválidas' };
      }
      const url = `https://router.project-osrm.org/route/v1/${perfil}/${origem.lng},${origem.lat};${CASA.coords.lng},${CASA.coords.lat}?overview=full&geometries=geojson`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('OSRM ' + resp.status);
      const json = await resp.json();
      if (!json.routes || !json.routes.length) {
        return { ok: false, error: 'Rota não encontrada' };
      }
      const r = json.routes[0];
      return {
        ok: true,
        distanciaKm: +(r.distance / 1000).toFixed(2),
        duracaoMin: Math.round(r.duration / 60),
        geometry: r.geometry // GeoJSON LineString
      };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  // Geocoding direto (endereço → coords) via Nominatim
  async function buscarEndereco(query) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query + ', Brasília, DF, Brasil')}`;
      const resp = await fetch(url, { headers: { 'Accept-Language': 'pt-BR' } });
      const arr = await resp.json();
      if (!arr.length) return { ok: false, error: 'Endereço não encontrado' };
      return {
        ok: true,
        coords: { lat: +arr[0].lat, lng: +arr[0].lon },
        endereco: arr[0].display_name
      };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  window.CdCLocalAPI = {
    CASA,
    getLocalizacao,
    estaAberto,
    geolocalizarUsuario,
    calcularDistancia,
    calcularRota,
    buscarEndereco
  };
})();
