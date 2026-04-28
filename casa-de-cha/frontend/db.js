/* ─── CASA DE CHÁ — db.js ─────────────────────────────────────────────
   Camada de banco de dados usando IndexedDB.
   Expõe window.CasaDB com métodos assíncronos por store.

   Stores / esquema:
     cardapio    { id*, nome, categoria, preco, descricao, img, ativo }
     pedidos     { id*, mesa, itens[], status, total, hora }
     mesas       { num*(keyPath), capacidade, status }
     usuarios    { id*, nome, email, role, criado }        idx: email, role
     reservas    { id*, cliente, data, hora, pessoas, status }
     carrinho    { id*, nome, qtd, preco }
     meusPedidos { id*(string), data, total, status, itens }
──────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const DB_NAME    = 'casa-de-cha-db';
  const DB_VERSION = 1;

  /* schema de cada store: { keyPath, autoIncrement?, indexes[] } */
  const SCHEMA = {
    cardapio:    { keyPath: 'id', autoIncrement: true,  indexes: [{ name: 'categoria', unique: false }, { name: 'ativo', unique: false }] },
    pedidos:     { keyPath: 'id', autoIncrement: true,  indexes: [{ name: 'status', unique: false }, { name: 'mesa', unique: false }] },
    mesas:       { keyPath: 'num', autoIncrement: false, indexes: [{ name: 'status', unique: false }] },
    usuarios:    { keyPath: 'id', autoIncrement: true,  indexes: [{ name: 'email', unique: true }, { name: 'role', unique: false }] },
    reservas:    { keyPath: 'id', autoIncrement: true,  indexes: [{ name: 'data', unique: false }, { name: 'status', unique: false }, { name: 'cliente', unique: false }] },
    carrinho:    { keyPath: 'id', autoIncrement: true,  indexes: [] },
    meusPedidos: { keyPath: 'id', autoIncrement: false, indexes: [{ name: 'status', unique: false }] },
  };

  const STORE_NAMES = Object.keys(SCHEMA);

  let _db = null; // instância IDBDatabase

  /* ── abrir / criar o banco ─────────────────────────────────────── */
  function open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        for (const [storeName, cfg] of Object.entries(SCHEMA)) {
          if (db.objectStoreNames.contains(storeName)) continue;
          const store = db.createObjectStore(storeName, {
            keyPath: cfg.keyPath,
            autoIncrement: !!cfg.autoIncrement,
          });
          for (const idx of cfg.indexes) {
            store.createIndex(idx.name, idx.name, { unique: idx.unique });
          }
        }
      };

      req.onsuccess = (e) => {
        _db = e.target.result;

        // Tratar quebras de versão inesperadas
        _db.onversionchange = () => {
          _db.close();
          console.warn('[CasaDB] Banco atualizado em outra aba. Recarregando…');
          location.reload();
        };

        resolve(_db);
      };

      req.onerror   = (e) => reject(new Error('[CasaDB] open: ' + e.target.error));
      req.onblocked = ()  => console.warn('[CasaDB] Abertura bloqueada por outra aba.');
    });
  }

  /* ── helpers de transação ──────────────────────────────────────── */
  function _tx(stores, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(stores, mode);
      const res = fn(tx);
      tx.oncomplete = () => resolve(res instanceof Promise ? res : undefined);
      tx.onerror    = (e) => reject(new Error('[CasaDB] tx: ' + e.target.error));
      tx.onabort    = (e) => reject(new Error('[CasaDB] tx aborted: ' + e.target.error));
    });
  }

  function _req(idbReq) {
    return new Promise((resolve, reject) => {
      idbReq.onsuccess = () => resolve(idbReq.result);
      idbReq.onerror   = () => reject(new Error('[CasaDB] req: ' + idbReq.error));
    });
  }

  /* ── API pública ───────────────────────────────────────────────── */

  /** Retorna todos os registros de um store */
  function getAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror   = () => reject(req.error);
    });
  }

  /** Retorna um registro pelo keyPath */
  function getById(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror   = () => reject(req.error);
    });
  }

  /** Retorna registros por índice */
  function getByIndex(storeName, indexName, value) {
    return new Promise((resolve, reject) => {
      const tx    = _db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const idx   = store.index(indexName);
      const range = IDBKeyRange.only(value);
      const req   = idx.getAll(range);
      req.onsuccess = () => resolve(req.result);
      req.onerror   = () => reject(req.error);
    });
  }

  /** Insere ou atualiza um registro (put = upsert) */
  function putItem(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).put(item);
      req.onsuccess = () => resolve(req.result);   // retorna a key gerada
      req.onerror   = () => reject(req.error);
    });
  }

  /** Remove um registro pelo keyPath */
  function deleteItem(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).delete(key);
      req.onsuccess = () => resolve();
      req.onerror   = () => reject(req.error);
    });
  }

  /** Apaga todos os registros de um store */
  function clearStore(storeName) {
    return new Promise((resolve, reject) => {
      const tx  = _db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).clear();
      req.onsuccess = () => resolve();
      req.onerror   = () => reject(req.error);
    });
  }

  /** Insere vários registros em um store numa só transação */
  async function bulkPut(storeName, items) {
    if (!items || items.length === 0) return;
    return new Promise((resolve, reject) => {
      const tx    = _db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      items.forEach(item => store.put(item));
      tx.oncomplete = () => resolve();
      tx.onerror    = (e) => reject(e.target.error);
    });
  }

  /** Lê todos os stores de uma vez e retorna o objeto { storeName: [] } */
  async function loadAll() {
    const result = {};
    await Promise.all(
      STORE_NAMES.map(async (name) => {
        result[name] = await getAll(name);
      })
    );
    return result;
  }

  /**
   * Persiste o estado completo (objeto { storeName: [] }).
   * Limpa cada store antes de reinserir — equivale a "salvar tudo".
   */
  async function saveAll(data) {
    for (const storeName of STORE_NAMES) {
      const items = data[storeName];
      if (!Array.isArray(items)) continue;
      await clearStore(storeName);
      await bulkPut(storeName, items);
    }
  }

  /**
   * Seed inicial: só insere se o store estiver vazio.
   * Garante que dados demo aparecem na primeira abertura.
   */
  async function seedIfEmpty(data) {
    for (const storeName of STORE_NAMES) {
      const items = data[storeName];
      if (!Array.isArray(items) || items.length === 0) continue;
      const existing = await getAll(storeName);
      if (existing.length === 0) {
        await bulkPut(storeName, items);
      }
    }
  }

  /** Apaga completamente o banco (usado em resetData) */
  function dropDatabase() {
    return new Promise((resolve, reject) => {
      if (_db) { _db.close(); _db = null; }
      const req = indexedDB.deleteDatabase(DB_NAME);
      req.onsuccess = () => resolve();
      req.onerror   = () => reject(req.error);
    });
  }

  /* ── expor ─────────────────────────────────────────────────────── */
  window.CasaDB = {
    open,
    getAll,
    getById,
    getByIndex,
    putItem,
    deleteItem,
    clearStore,
    bulkPut,
    loadAll,
    saveAll,
    seedIfEmpty,
    dropDatabase,
    get storeNames() { return [...STORE_NAMES]; },
    get isOpen()     { return _db !== null; },
  };
})();
