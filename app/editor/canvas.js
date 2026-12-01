/* 편집 화면(캔버스) — 사이트 CSS 넣기, 효과 · 연결 안 된 버튼 표시, 붙여넣기 정리, 블록, 한국어 이름
   편집기 조각 — main.js 가 순서대로 실행합니다. X: 조각끼리 함께 쓰는 것(editor · S · 공통 도구 · 다른 조각의 함수) */
KZ.part(function (X) {
  'use strict';
  const { editor, S, pname, realPages } = X;
  const { $, toast } = KZ.ui;

  // ---------- 편집 화면(캔버스): 사이트 CSS · 표시 · 블록 ----------
  // 연결 안 된 버튼: 버튼 · 카드 모양 링크인데 href 가 비었거나 '#' 이고 팝업 등도 없는 것, 또는 '페이지 이동'인데 주소가 없는 것
  const UNLINKED_SEL = ['a.btn', 'a.btn-line', 'a.ct-i', 'a.hero-now', 'a.more'].map(c => c + '[href="#"]:not([data-click]),' + c + '[href=""]:not([data-click])').join(',') + ',[data-click="go"]:not([data-go]),a[href=""]:not([data-click])';
  // 없는 페이지로 가는 링크: #주소 인데 그런 페이지가 없음 (지운 페이지 등) — 내보낸 사이트에서 누르면 첫 페이지로 가 버림
  function deadSel() {
    const ids = realPages().map(p => String(p.getId()).replace(/["\\]/g, ''));
    return 'a[href^="#"]:not([href="#"]):not([data-click])' + ids.map(i => ':not([href="#' + i + '"])').join('') +
      ',[data-click="go"][data-go^="#"]:not([data-go="#"])' + ids.map(i => ':not([data-go="#' + i + '"])').join('');
  }
  function unlinkedReport() {
    const out = [], dead = deadSel();
    X.orderedPages().forEach(p => {
      const t = document.createElement('template'); t.innerHTML = p.getMainComponent().getInnerHTML();
      const n = t.content.querySelectorAll(UNLINKED_SEL).length, d = t.content.querySelectorAll(dead).length;
      if (n || d) out.push({ name: pname(p), n, d });
    });
    return out;
  }
  function linkCss() { let d = ''; try { d = ',' + deadSel(); } catch (e) { /* 페이지 준비 전 */ } return UNLINKED_SEL + d + '{outline:1px dashed #e5484d!important;outline-offset:3px}'; }
  function refreshLinkCss() { const c = linkCss(); docs.forEach(d => { try { const u = d.getElementById('kz-unlinked'); if (u && u.textContent !== c) u.textContent = c; } catch (e) { docs.delete(d); } }); }

  // 캔버스에 사이트 CSS 주입
  const docs = new Set();
  function injectDoc(doc) {
    if (!doc || !doc.head) return;
    if (!doc.getElementById('kz-base')) {
      doc.head.insertAdjacentHTML('beforeend', KZ.fontHead('', { all: true, base: new URL('.', location.href).href }));
      const b = doc.createElement('style'); b.id = 'kz-base'; b.textContent = KZ.site.base + '\n' + KZ.site.motion; doc.head.appendChild(b);
      const t = doc.createElement('style'); t.id = 'kz-theme'; doc.head.appendChild(t);
      // 효과 표시: 편집 화면에서만 노란 점선 (미리보기 · 내보내기에는 없음)
      const fm = doc.createElement('style'); fm.id = 'kz-fxmark';
      fm.textContent = 'html.kz-fx [data-anim]:not([data-anim=""]),html.kz-fx [data-hover]:not([data-hover=""]),html.kz-fx [data-click]:not([data-click=""]),html.kz-fx [data-scroll]:not([data-scroll=""]){outline:1px dashed rgba(242,201,76,.95);outline-offset:3px}';
      doc.head.appendChild(fm);
      // 연결 안 된 버튼 · 카드: 빨간 점선 (편집 화면만)
      const ul = doc.createElement('style'); ul.id = 'kz-unlinked';
      ul.textContent = linkCss();
      doc.head.appendChild(ul);
      // 편집 화면만: 바탕을 테마 색으로 (GrapesJS 기본 흰 바탕보다 우선), 다 지운 글은 높이를 남기고 [빈 글] 표시
      const ed = doc.createElement('style'); ed.id = 'kz-edit';
      ed.textContent = 'html body{background:var(--bg)}' +
        ':is(p,h1,h2,h3,h4,h5,h6,li,blockquote,figcaption):empty{min-height:1em;min-width:3em}' +
        ':is(p,h1,h2,h3,h4,h5,h6,li,blockquote,figcaption):empty:not(:focus)::before{content:"[빈 글]";opacity:.35;font-size:max(12px,.6em)}' +
        ':is(a,button):empty{display:inline-block;min-width:3em;min-height:1em;vertical-align:middle}' +
        ':is(a,button):empty:not(:focus)::before{content:"[빈 링크]";opacity:.45;font-size:12px}';
      doc.head.appendChild(ed);
      // Alt(⌥)+클릭: 링크가 가리키는 페이지로 이동
      const jump = e => {
        if (!e.altKey) return;
        const a = e.target.closest && e.target.closest('[data-click="go"][data-go^="#"], a[href^="#"]'); if (!a) return;
        const id = (a.getAttribute('data-go') || a.getAttribute('href') || '').slice(1);
        if (id && editor.Pages.get(id)) { e.preventDefault(); e.stopPropagation(); if (e.type === 'click') editor.Pages.select(id); }
      };
      doc.addEventListener('mousedown', jump, true); doc.addEventListener('click', jump, true);
      // 붙여넣기: 워드 · 웹의 서식은 버리고 글만 (굵게 · 기울임 · 줄바꿈 · 링크만 남김, 링크 안에서는 링크도 뺌)
      doc.addEventListener('paste', e => {
        const t = e.target && (e.target.nodeType === 1 ? e.target : e.target.parentElement);
        const ed = t && t.closest && t.closest('[contenteditable="true"]'); if (!ed || !e.clipboardData) return;
        e.preventDefault(); e.stopPropagation();
        const sel = doc.getSelection(), at = sel && sel.anchorNode, inLink = !!(at && (at.nodeType === 1 ? at : at.parentElement).closest('a'));
        const html = KZ.cleanPaste(e.clipboardData.getData('text/html'), e.clipboardData.getData('text/plain'), inLink);
        if (html) doc.execCommand('insertHTML', false, html);
      }, true);
      doc.addEventListener('keydown', X.saveKey, true);
      // 글 고치는 중 Esc → 고치기 끝
      doc.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const m = editor.getEditing(), v = m && (m.view || m); if (v && v.disableEditing) { e.preventDefault(); v.disableEditing(); } }, true);
    }
    doc.getElementById('kz-theme').textContent = KZ.themeCss(S);
    doc.documentElement.classList.toggle('kz-fx', fxMark);
    docs.add(doc);
  }
  let fxMark = true; try { fxMark = localStorage.getItem('kz-fxmark') !== '0'; } catch (e) { /* 기본 켬 */ }
  function setFxMark(on) {
    fxMark = on; try { localStorage.setItem('kz-fxmark', on ? '1' : '0'); } catch (e) { /* 무시 */ }
    docs.forEach(d => { try { d.documentElement.classList.toggle('kz-fx', on); } catch (e) { docs.delete(d); } });
    const b = $('#fxMarkBtn'); if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  }
  function fxMarkInit() { $('#fxMarkBtn').onclick = () => setFxMark(!fxMark); setFxMark(fxMark); }
  function refreshTheme() { docs.forEach(d => { try { const t = d.getElementById('kz-theme'); if (t) t.textContent = KZ.themeCss(S); else docs.delete(d); } catch (e) { docs.delete(d); } }); }
  // 프레임(페이지 · 기기 전환 때 새로 생김)의 머리 · 본문이 다 만들어진 뒤에 넣음 — 'canvas:frame:load' 때 넣으면 GrapesJS 가 머리를 다시 써서 지워짐
  editor.on('canvas:frame:load:body', ({ window: w }) => injectDoc(w.document));

  // 블록
  KZ.BLOCKS.forEach(([id, label, category, media, content]) => {
    editor.Blocks.add(id, { label, category, media, content: typeof content === 'function' ? content() : content, attributes: { 'data-bid': id } });
  });
  // 끌어다 놓은 블록은 바로 고름 (어디 들어갔는지 보이게)
let dropAdds = null; // 끄는 동안 새로 들어온 요소들 (block:drag:stop 이 넣은 요소를 알려 주지 않아 직접 모음)
  editor.on('block:drag:start', () => { dropAdds = []; });
  editor.on('component:add', c => { if (dropAdds) dropAdds.push(c); });
  editor.on('block:drag:stop', () => {
    const list = dropAdds || []; dropAdds = null;
    const x = list.find(c => c.parent() && !list.includes(c.parent())); // 새로 들어온 것 중 맨 바깥 요소
    if (x) setTimeout(() => { editor.select(x); try { x.getEl().scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* 무시 */ } }, 50);
  });
  // 블록을 누르기만 해도 넣기 (선택한 요소 아래) — 패널을 창 밖으로 꺼냈을 때 끌어다 놓기 대신
  $('#blocks').addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('.gjs-block'); if (!el) return;
    const b = editor.Blocks.get(el.getAttribute('data-bid')); if (!b) return;
    const c = b.get('content'); X.insertNear(editor.getSelected(), typeof c === 'string' ? c : JSON.parse(JSON.stringify(c)));
    toast(b.get('label') + ' 을(를) 넣었습니다');
  });

  // 글 도구줄 · 고른 요소 위 작은 도구줄 설명을 한국어로 (레이어 이름 · 고급 탭은 config.js C.I18N_KO)
  try {
    // 작은 도구줄은 화면 요소에만 설명을 붙임 (요소의 toolbar 값을 바꾸면 작업 파일 · 되돌리기에 섞일 수 있어서). 아이콘 모양으로 구분
    const TB = [['M13,20H11V8', '바깥 요소 고르기'], ['M13,6V11', '끌어서 옮기기'], ['M19,21H8V7', '복제'], ['M19,4H15.5', '삭제']];
    const tbKo = () => document.querySelectorAll('.gjs-toolbar-item').forEach(it => {
      if (it.title) return; const p = it.querySelector('path'), d = p ? p.getAttribute('d') || '' : '';
      const m = TB.find(x => d.startsWith(x[0])); if (m) it.title = m[1];
    });
    const gjs = document.getElementById('gjs'); if (gjs) new MutationObserver(tbKo).observe(gjs, { childList: true, subtree: true });
    // 고급 탭 '클래스' 칸이 두 번 그려짐(GrapesJS 가 #selectors 에 두 번 붙임) → 하나만 남김. 둘 다 같은 내용으로 작동함
    const selBox = document.getElementById('selectors');
    const oneSel = () => { while (selBox.children.length > 1) selBox.lastElementChild.remove(); };
    if (selBox) { oneSel(); new MutationObserver(oneSel).observe(selBox, { childList: true }); }
    const RT = { bold: '굵게', italic: '기울임', underline: '밑줄', strikethrough: '취소선', link: '링크 (주소는 오른쪽 디자인 탭에서)', wrap: '묶기' };
    const rtKo = () => editor.RichTextEditor.getAll().forEach(a => { if (!RT[a.name]) return; if (a.attributes) a.attributes.title = RT[a.name]; if (a.btn) a.btn.title = RT[a.name]; });
    rtKo(); editor.on('rte:enable', rtKo);
  } catch (e) { /* 이름 번역 실패해도 편집에는 문제 없음 */ }

  Object.assign(X, { fxMarkInit, injectDoc, refreshLinkCss, refreshTheme, unlinkedReport });
});
