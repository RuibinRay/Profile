/*
 * viewer.js — preview a document without leaving the page.
 *
 *   RJY.preview(doc)   doc = { title, kind, url (the file to download), preview (a page, PDF or image to show), size }
 *
 * The preview opens over the page in a full-window frame with Download and "Open in a new tab". Closing it
 * (×, Esc, or the browser's Back button) leaves the visitor exactly where they were: the page under it never
 * moves. Opening adds one history entry with the same address, so Back closes the preview instead of
 * leaving the page.
 */
(function () {
  var RJY = window.RJY = window.RJY || {};
  var box = null, lastFocus = null, pushedHere = false, keepY = 0, keepX = 0, oldRestore = null;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function fileName(url) { return decodeURIComponent(String(url || '').split('/').pop().split('?')[0]); }

  function close(fromHistory) {
    if (!box) return;
    var b = box; box = null;
    b.classList.remove('is-open');
    setTimeout(function () { b.remove(); }, 220);
    if (RJY.lockScroll) RJY.lockScroll(false); else document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey, true);
    if (!fromHistory && pushedHere && history.state && history.state.rjyViewer) { pushedHere = false; history.back(); }
    pushedHere = false;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    // the page under the preview stays where it was: the browser's own restoring (on Back) is held off
    var y = keepY, x = keepX;
    function put() { if (Math.abs(window.pageYOffset - y) > 1) { var r = document.documentElement, sb = r.style.scrollBehavior; r.style.scrollBehavior = 'auto'; window.scrollTo(x, y); r.style.scrollBehavior = sb; } }
    put(); requestAnimationFrame(put); setTimeout(put, 60); setTimeout(put, 200);
    setTimeout(function () { if (oldRestore && 'scrollRestoration' in history) { try { history.scrollRestoration = oldRestore; } catch (e) {} } oldRestore = null; }, 260);
  }
  function onKey(e) {
    if (!box) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var f = box.querySelectorAll('a[href], button, iframe');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  window.addEventListener('popstate', function (e) {
    if (box && !(e.state && e.state.rjyViewer)) close(true);
  });

  RJY.preview = function (doc) {
    if (!doc || !doc.preview) return;
    if (box) close(true);
    lastFocus = document.activeElement;
    keepY = window.pageYOffset; keepX = window.pageXOffset;
    if ('scrollRestoration' in history && !oldRestore) { oldRestore = history.scrollRestoration; try { history.scrollRestoration = 'manual'; } catch (e) {} }
    var src = doc.preview, isImg = /\.(webp|png|jpe?g|gif|svg)(\?|$)/i.test(src);
    var frame = isImg ? el('img', { class: 'viewer__img', src: src, alt: doc.title })
                      : el('iframe', { class: 'viewer__frame', src: src, title: 'Preview: ' + doc.title, loading: 'eager' });
    var shut = el('button', { type: 'button', class: 'viewer__btn viewer__close', 'aria-label': 'Close the preview', text: '×' });
    var actions = el('div', { class: 'viewer__actions' }, [
      doc.url ? el('a', { class: 'viewer__btn viewer__btn--gold', href: doc.url, download: fileName(doc.url), text: 'Download' + (doc.size ? ' · ' + doc.size : '') }) : null,
      el('a', { class: 'viewer__btn', href: src, target: '_blank', rel: 'noopener', text: 'Open in a new tab' }),
      shut
    ]);
    box = el('div', { class: 'viewer', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Preview: ' + doc.title }, [
      el('div', { class: 'viewer__bar' }, [
        el('p', { class: 'viewer__title' }, [el('span', { class: 'viewer__kind', text: doc.kind || 'Document' }), el('b', { text: doc.title })]),
        actions
      ]),
      el('div', { class: 'viewer__body' }, [el('p', { class: 'viewer__loading', text: 'Loading the preview…' }), frame])
    ]);
    frame.addEventListener('load', function () { box && box.classList.add('is-loaded'); });
    shut.addEventListener('click', function () { close(); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.body.appendChild(box);
    if (RJY.lockScroll) RJY.lockScroll(true); else document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true);
    try { history.pushState(Object.assign({}, history.state || {}, { rjyViewer: 1 }), '', location.href); pushedHere = true; } catch (e) { pushedHere = false; }
    requestAnimationFrame(function () { box && box.classList.add('is-open'); shut.focus({ preventScroll: true }); });
  };
  RJY.closePreview = function () { close(); };

  /* the viewer's look: one small stylesheet, shared by every page that loads this script */
  var css = '' +
    '.viewer{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:rgba(6,8,14,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .2s ease;padding:clamp(0px,2vw,24px)}' +
    '.viewer.is-open{opacity:1}' +
    '.viewer__bar{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;padding:12px 16px;background:#11141b;color:#eef1f6;border-radius:10px 10px 0 0;border:1px solid rgba(255,255,255,.12);border-bottom:0}' +
    '.viewer__title{margin:0;display:flex;flex-direction:column;gap:2px;font:600 15px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;min-width:0}' +
    '.viewer__title b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.viewer__kind{font:600 11px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#f6c443}' +
    '.viewer__actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}' +
    '.viewer__btn{font:600 13px/1 system-ui,-apple-system,Segoe UI,sans-serif;color:#eef1f6;background:transparent;border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:9px 14px;text-decoration:none;cursor:pointer}' +
    '.viewer__btn:hover,.viewer__btn:focus-visible{background:rgba(255,255,255,.1);outline:none;border-color:#fff}' +
    '.viewer__btn--gold{background:#f6c443;color:#151515;border-color:#f6c443}.viewer__btn--gold:hover,.viewer__btn--gold:focus-visible{background:#ffd86b;color:#151515}' +
    '.viewer__close{font-size:22px;line-height:14px;padding:8px 12px}' +
    '.viewer__body{position:relative;flex:1;min-height:0;background:#2b2f36;border:1px solid rgba(255,255,255,.12);border-radius:0 0 10px 10px;overflow:hidden}' +
    '.viewer__frame{position:absolute;inset:0;width:100%;height:100%;border:0;background:#2b2f36}' +
    '.viewer__img{display:block;max-width:100%;max-height:100%;margin:auto;object-fit:contain}' +
    '.viewer__loading{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#cfd5df;font:14px system-ui,sans-serif}' +
    '.viewer.is-loaded .viewer__loading{display:none}' +
    '@media (prefers-reduced-motion:reduce){.viewer{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();
