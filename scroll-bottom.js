(function () {
  const BTN_ID = 'tm-scroll-bottom';
  if (document.getElementById(BTN_ID)) return;

  const btn = document.createElement('button');
  btn.id = BTN_ID;
  btn.textContent = '↓';
  btn.title = 'Scroll to bottom';
  Object.assign(btn.style, {
    position: 'fixed',
    right: '20px',
    bottom: '180px',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(31,34,41,0.95)',
    color: '#d8dee8',
    fontSize: '20px',
    lineHeight: '1',
    cursor: 'pointer',
    zIndex: '99999',
    display: 'none',
    boxShadow: '0 4px 14px rgba(0,0,0,0.45)'
  });
  document.body.appendChild(btn);

  function findScroller() {
    let best = null, bestOverflow = 0;
    document.querySelectorAll('div').forEach(function (el) {
      const s = getComputedStyle(el);
      if (s.overflowY !== 'auto' && s.overflowY !== 'scroll') return;
      const overflow = el.scrollHeight - el.clientHeight;
      if (el.clientHeight > 200 && overflow > bestOverflow) {
        bestOverflow = overflow;
        best = el;
      }
    });
    return best;
  }

  function update() {
    const sc = findScroller();
    if (!sc) return;
    const dist = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
    btn.style.display = dist > 200 ? 'block' : 'none';
  }

  btn.addEventListener('click', function () {
    const sc = findScroller();
    if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
  });

  new MutationObserver(update).observe(document.body, {
    childList: true, subtree: true, characterData: true
  });
  setInterval(update, 800);
  update();
})();
