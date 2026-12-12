(() => {
  'use strict';
  const config = window.WEDDING_CONFIG || {};
  const title = config.title || 'Our Wedding';
  document.title = `${title} | Share Your Photos`;
  document.getElementById('weddingDate').textContent = config.weddingDate || 'Our special day';
  document.getElementById('footerMark').textContent = `${title} · ${(config.weddingDate || '').slice(-4)}`;

  const iframe = document.getElementById('uploadFrame');
  const url = config.appsScriptUrl || '';
  const valid = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(url);
  if (!valid) {
    document.getElementById('notConfigured').hidden = false;
    document.getElementById('uploadCard').hidden = true;
    return;
  }

  iframe.src = url;
  iframe.hidden = false;
  document.getElementById('directUpload').href = url;
  document.getElementById('iframeHint').hidden = false;

  // The uploader tells us how tall it is, so the paper card fits it with no inner scrolling.
  // (Messages come from Google's frame inside ours; anything else is ignored. Without them the card keeps its CSS height.)
  window.addEventListener('message', (event) => {
    if (!/^https:\/\/([a-z0-9-]+\.)*(googleusercontent\.com|script\.google\.com)$/.test(event.origin)) return;
    const data = event.data;
    if (!data || data.type !== 'ar-photos-height') return;
    const height = Math.round(Number(data.height));
    if (height >= 80 && height <= 6000) iframe.style.height = `${height}px`;
  });
})();
