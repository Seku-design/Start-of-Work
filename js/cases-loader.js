/**
 * Seku Portfolio — Modular Case Media Loader
 * Подтягивает медиатеку каждого кейса из assets/img/cases/manifest.json
 * Без зависимостей и без изменения остальной логики сайта.
 */
(function (window) {
  'use strict';

  const MANIFEST_URL = 'assets/img/cases/manifest.json';
  let cache = null;
  let pendingPromise = null;

  async function loadManifest() {
    if (cache) return cache;
    if (pendingPromise) return pendingPromise;

    pendingPromise = fetch(`${MANIFEST_URL}?v=${Date.now()}`, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        cache = data && typeof data === 'object' ? data : {};
        return cache;
      })
      .catch((err) => {
        console.warn('[CasesMedia] Не удалось загрузить manifest.json:', err);
        cache = {};
        return cache;
      });

    return pendingPromise;
  }

  /**
   * Возвращает массив путей к изображениям для конкретного кейса (например, 'case-01')
   */
  async function getImages(caseId, fallbackImages = []) {
    const manifest = await loadManifest();
    const list = manifest[caseId];
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }
    return fallbackImages;
  }

  /**
   * Возвращает обложку (первое фото) для карточки кейса
   */
  async function getCover(caseId, fallbackCover = '') {
    const images = await getImages(caseId, fallbackCover ? [fallbackCover] : []);
    return images[0] || fallbackCover;
  }

  /**
   * Автоматически подставляет обложки во все элементы с атрибутом [data-case-cover="case-01"]
   */
  async function hydrateCovers(root = document) {
    const targets = root.querySelectorAll('[data-case-cover]');
    if (!targets.length) return;

    await loadManifest();
    for (const el of targets) {
      const caseId = el.getAttribute('data-case-cover');
      const fallback = el.getAttribute('src') || '';
      const cover = await getCover(caseId, fallback);
      if (cover && el.getAttribute('src') !== cover) {
        el.setAttribute('src', cover);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateCovers();
  });

  window.CasesMedia = {
    loadManifest,
    getImages,
    getCover,
    hydrateCovers
  };
})(window);
