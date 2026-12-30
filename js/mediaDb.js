(function (App) {
  'use strict';

  const DB_NAME = 'abel_lidya_media_db_v1';
  const STORE_NAME = 'blobs';
  const urlCache = new Map();
  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (typeof window.indexedDB === 'undefined') {
        reject(new Error('IndexedDB tidak tersedia di browser ini.'));
        return;
      }
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function put(key, blob) {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    if (urlCache.has(key)) {
      try { URL.revokeObjectURL(urlCache.get(key)); } catch {}
    }
    const url = URL.createObjectURL(blob);
    urlCache.set(key, url);
    return url;
  }

  async function getUrl(key) {
    if (!key) return null;
    if (urlCache.has(key)) return urlCache.get(key);
    try {
      const db = await openDb();
      const blob = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      urlCache.set(key, url);
      return url;
    } catch {
      return null;
    }
  }

  async function remove(key) {
    if (!key) return;
    if (urlCache.has(key)) {
      try { URL.revokeObjectURL(urlCache.get(key)); } catch {}
      urlCache.delete(key);
    }
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Non-fatal
    }
  }

  App.mediaDb = {
    put,
    getUrl,
    remove
  };
})(window.LidyaAbel = window.LidyaAbel || {});
