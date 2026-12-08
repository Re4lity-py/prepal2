/* Matières du site. date : mets la date d'un contrôle ici (ex. '2026-12-17T09:00:00+01:00') pour afficher le J−. */
(function () {
  'use strict';
  const LIST = [
    { id: 'algo', name: 'Algo S3', date: null },
    { id: 'ma3', name: 'Maths S3', date: null }
  ];
  const get = id => LIST.find(s => s.id === id) || null;
  const cc = id => { const s = get(id); return s && s.date ? Date.parse(s.date) : null; };
  const sprint = id => {
    const t = cc(id); if (!t || t < Date.now()) return null;
    const d = Math.round((new Date(new Date(t).toDateString()) - new Date(new Date().toDateString())) / 864e5);
    return d <= 10 ? d : null;
  };
  const filled = v => v != null && (typeof v === 'object' ? Object.keys(v).length > 0 : String(v).trim() !== '');
  const realCopy = r => !!r && !r.vide && (+r.note !== 0 || r.a > 0 || !!r.ann || Object.values(r.ans || {}).some(filled));
  window.SiteSubjects = { list: LIST, get, cc, sprint, realCopy, ccNum: () => 1 };
})();
