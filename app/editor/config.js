/* 편집기 설정값 — 테마 · 글꼴 · 효과 목록 · 스타일 패널 구성
   새 테마나 글꼴을 추가할 때는 이 파일만 고치면 됩니다. */
window.KZ = window.KZ || {};
(function (KZ) {
  'use strict';
  var C = {};
  // 글꼴 출처 — 이름: 'g:Google Fonts 값' | 'css:주소' | 'local:파일 이름 앞부분 (app/fonts/)'
  // 내보낸 사이트에는 실제로 쓴 글꼴만 넣습니다 (KZ.fontHead). 편집 화면은 모두 불러옵니다 (CSS만, 글꼴 파일은 쓸 때 받음).
  C.FONT_SRC = {
    'Noto Sans KR': 'g:Noto+Sans+KR:wght@300;400;500;700',
    'Noto Serif KR': 'g:Noto+Serif+KR:wght@400;600',
    'Gowun Batang': 'g:Gowun+Batang:wght@400;700',
    'Gowun Dodum': 'g:Gowun+Dodum',
    'Nanum Myeongjo': 'g:Nanum+Myeongjo:wght@400;700',
    'Inter': 'g:Inter:wght@400;500;600',
    'IBM Plex Sans KR': 'g:IBM+Plex+Sans+KR:wght@300;400;500;600',
    'Playfair Display': 'g:Playfair+Display:wght@400;600',
    'Figtree': 'g:Figtree:wght@400;800',
    'Poppins': 'g:Poppins:wght@400;500',
    'Pretendard Variable': 'css:https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
    'WMW Heros': 'local:wmw-heros' // 헬베티카풍 — TeX Gyre Heros 파생본 (app/fonts/README.md)
  };
  C.THEMES = {
    white: { name: '갤러리 화이트', bg: '#F4F2EE', ink: '#1A1A1A', sub: '#5E5E5E', line: '#D2CFC8', accent: '#1A1A1A' },
    dark: { name: '갤러리 다크', bg: '#141414', ink: '#F1EFEA', sub: '#A7A39B', line: '#34322E', accent: '#F1EFEA' },
    paper: { name: '종이', bg: '#EDE6D9', ink: '#2A251E', sub: '#6B6255', line: '#CFC4B1', accent: '#7A3B1E' },
    concrete: { name: '콘크리트', bg: '#DCDDDB', ink: '#151515', sub: '#4E504D', line: '#B9BBB7', accent: '#151515' },
    // 0.9.0 — 글자 · 버튼 명암 대비 4.5:1 이상 (자동 점검)
    navy: { name: '네이비', bg: '#F3F4F6', ink: '#14213D', sub: '#55607A', line: '#D3D7E0', accent: '#1F3A8A' },
    sage: { name: '세이지', bg: '#E9EDE6', ink: '#1F2A22', sub: '#56625A', line: '#C9D1C5', accent: '#3F5E44' },
    terracotta: { name: '테라코타', bg: '#F3E9E1', ink: '#2B1D16', sub: '#6E5A4E', line: '#DCCBBD', accent: '#A3462A' },
    butter: { name: '크림 버터', bg: '#FBF5E6', ink: '#2A2620', sub: '#6A6152', line: '#E6DCC3', accent: '#8A5A00' },
    lavender: { name: '라벤더', bg: '#F1EEF6', ink: '#231F2E', sub: '#625B72', line: '#D8D2E4', accent: '#5D4E8C' },
    inkgold: { name: '먹 · 금', bg: '#111111', ink: '#EDE8DC', sub: '#A8A293', line: '#2E2C28', accent: '#C8A55A' },
    lime: { name: '블랙 · 라임', bg: '#0E0E0E', ink: '#F2F2F2', sub: '#A3A3A3', line: '#2B2B2B', accent: '#C6F432' },
    exhibit: { name: '전시 회색', bg: '#EBEBEB', ink: '#1A1A1A', sub: '#535353', line: '#D2D2D2', accent: '#1A1A1A' },
    blueprint: { name: '블루프린트', bg: '#EAF1FB', ink: '#0B2545', sub: '#4A5D78', line: '#C8D6EA', accent: '#1D4ED8' }
  };
  C.COLOR_KEYS = [['bg', '배경'], ['ink', '글자'], ['sub', '보조 글자'], ['line', '선'], ['accent', '강조 (버튼)']];
  C.FONTS = {
    serif: { name: '명조 제목 + 고딕 본문', h: "'Noto Serif KR',serif", b: "'Noto Sans KR',sans-serif" },
    sans: { name: '고딕 (Noto Sans KR)', h: "'Noto Sans KR',sans-serif", b: "'Noto Sans KR',sans-serif" },
    gowun: { name: '고운바탕 (부드러운 명조)', h: "'Gowun Batang',serif", b: "'Gowun Batang',serif" },
    nanum: { name: '나눔명조 + 고딕', h: "'Nanum Myeongjo',serif", b: "'Noto Sans KR',sans-serif" },
    inter: { name: 'Inter + 고딕 (모던)', h: "Inter,'Noto Sans KR',sans-serif", b: "Inter,'Noto Sans KR',sans-serif" },
    heros: { name: '헬베티카풍 + Pretendard', h: "'WMW Heros','Pretendard Variable',sans-serif", b: "'WMW Heros','Pretendard Variable',sans-serif" },
    pretendard: { name: 'Pretendard (요즘 고딕)', h: "'Pretendard Variable',sans-serif", b: "'Pretendard Variable',sans-serif" },
    dodum: { name: '고운돋움 (부드러운 고딕)', h: "'Gowun Dodum',sans-serif", b: "'Gowun Dodum',sans-serif" },
    plex: { name: 'IBM Plex Sans KR (기술 · 서비스)', h: "'IBM Plex Sans KR',sans-serif", b: "'IBM Plex Sans KR',sans-serif" },
    exhibit: { name: 'Figtree + 가는 고딕 (전시)', h: "Figtree,'Noto Sans KR',sans-serif", b: "'Noto Sans KR',sans-serif", x: "Poppins,'Noto Sans KR',sans-serif" },
    playfair: { name: 'Playfair Display + 명조 (잡지)', h: "'Playfair Display','Noto Serif KR',serif", b: "'Noto Sans KR',sans-serif" }
  };
  C.TRANS = [['none', '없음'], ['fade', '페이드'], ['slide', '슬라이드'], ['curtain', '커튼'], ['blur', '블러'], ['zoom', '확대']];
  C.SPEED = { slow: 900, normal: 600, fast: 350 };
  C.ANIMS = [['', '없음'], ['fade-up', '떠오르기'], ['fade', '페이드'], ['zoom-in', '확대 등장'], ['slide-left', '오른쪽에서'], ['slide-right', '왼쪽에서'], ['blur-in', '흐림 해제'], ['mask', '가림막 열림']];
  C.HOVERS = [['', '없음'], ['zoom', '이미지 확대'], ['gray', '흑백→컬러'], ['caption', '캡션 올라옴'], ['lift', '떠오름'], ['cursor', '커서 미리보기']];
  C.SCROLLS = [['', '없음'], ['parallax', '패럴랙스'], ['sticky', '화면 고정'], ['bgfix', '배경 고정']];
  C.CLICKS = [['', '없음'], ['lightbox', '라이트박스'], ['panel', '측면 패널'], ['sheet', '하단 시트'], ['modal', '중앙 모달'], ['menu', '전체화면 메뉴'], ['go', '페이지 이동']];
  C.ENTER_KF = {
    'fade-up': [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }],
    fade: [{ opacity: 0 }, { opacity: 1 }],
    'zoom-in': [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }],
    'slide-left': [{ opacity: 0, transform: 'translateX(60px)' }, { opacity: 1, transform: 'none' }],
    'slide-right': [{ opacity: 0, transform: 'translateX(-60px)' }, { opacity: 1, transform: 'none' }],
    'blur-in': [{ opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)' }],
    mask: [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }]
  };
  C.DEFAULT_SET = 'basic';
  C.DEFAULT_S = function () {
    return { siteName: '내 사이트', theme: 'white', colors: Object.assign({}, C.THEMES.white), font: 'serif', transition: 'fade', speed: 'normal', assets: [] };
  };
  C.SECTORS = [
    { name: '배치 · 크기', open: false, properties: ['display', 'position', 'top', 'right', 'left', 'bottom', 'width', 'height', 'max-width', 'min-height', 'margin', 'padding', 'z-index'] },
    { name: '플렉스 정렬', open: false, properties: ['flex-direction', 'flex-wrap', 'justify-content', 'align-items', 'align-self', 'flex-basis', 'flex-grow', 'order'] },
    { name: '글자', open: false, properties: ['font-family', 'font-size', 'font-weight', 'letter-spacing', 'color', 'line-height', 'text-align', 'text-decoration', 'text-shadow'] },
    { name: '배경 · 테두리', open: false, properties: ['background-color', 'background', 'border-radius', 'border', 'box-shadow', 'opacity'] },
    { name: '변형 · 전환', open: false, properties: ['transform', 'transition', 'cursor', 'overflow'] }
  ];
  // GrapesJS 화면 글 한국어 (고급 탭 · 레이어 이름). 편집기를 만들 때 넣어야 처음부터 한국어로 그려짐 (나중에 setLocale 하면 고급 탭이 두 번 그려졌음)
  C.I18N_KO = {
    domComponents: { names: { '': '영역', box: '영역', div: '영역', br: '줄바꿈', section: '섹션', header: '머리', footer: '바닥글', nav: '메뉴', wrapper: '페이지', text: '글', textnode: '글', image: '그림', video: '영상', link: '링크', figure: '그림 묶음', figcaption: '캡션', span: '글 조각', ul: '목록', ol: '목록', li: '목록 항목', button: '버튼', svg: '아이콘', form: '양식', input: '입력', label: '라벨', iframe: '삽입', map: '지도', table: '표', row: '행', cell: '칸', comment: '주석', article: '글 묶음', aside: '곁', main: '본문', p: '문단', h1: '큰 제목', h2: '제목', h3: '소제목', blockquote: '인용', tbody: '표 본문', thead: '표 머리', tfoot: '표 바닥' } },
    selectorManager: { label: '클래스', selected: '고른 요소', emptyState: '- 상태 -', states: { hover: '마우스 올림', active: '누르는 중', 'nth-of-type(2n)': '짝수 번째' } },
    traitManager: { empty: '요소를 먼저 고르세요', label: '요소 설정', traits: { labels: { id: '아이디', title: '설명(title)', alt: '대체 글(alt)', href: '주소', target: '열기' }, attributes: { id: { placeholder: '예: about' }, title: { placeholder: '마우스를 올리면 보이는 글' }, alt: { placeholder: '그림 설명' }, href: { placeholder: '예: https://…' } }, options: { target: { false: '이 창', _blank: '새 창' } } } },
    styleManager: {
      empty: '요소를 먼저 고르세요', layer: '층', fileButton: '그림',
      properties: {
        display: '표시', position: '위치 방식', top: '위', right: '오른쪽', left: '왼쪽', bottom: '아래', width: '폭', height: '높이', 'max-width': '최대 폭', 'min-height': '최소 높이', margin: '바깥 여백', padding: '안쪽 여백', 'z-index': '겹침 순서',
        'flex-direction': '방향', 'flex-wrap': '줄 바꿈', 'justify-content': '가로 정렬', 'align-items': '세로 정렬', 'align-self': '나만 세로 정렬', 'flex-basis': '기본 크기', 'flex-grow': '늘어남', order: '순서',
        'font-family': '글꼴', 'font-size': '글자 크기', 'font-weight': '굵기', 'letter-spacing': '자간', color: '글자 색', 'line-height': '줄 간격', 'text-align': '정렬', 'text-decoration': '밑줄 · 취소선', 'text-shadow': '글자 그림자',
        'background-color': '배경색', background: '배경', 'border-radius': '모서리 둥글게', border: '테두리', 'box-shadow': '그림자', opacity: '투명도',
        transform: '변형', transition: '전환', cursor: '마우스 모양', overflow: '넘침',
        'text-shadow-h': '가로', 'text-shadow-v': '세로', 'text-shadow-blur': '흐림', 'text-shadow-color': '색',
        'box-shadow-h': '가로', 'box-shadow-v': '세로', 'box-shadow-blur': '흐림', 'box-shadow-spread': '퍼짐', 'box-shadow-color': '색', 'box-shadow-type': '종류',
        'margin-top-sub': '위', 'margin-right-sub': '오른쪽', 'margin-bottom-sub': '아래', 'margin-left-sub': '왼쪽',
        'padding-top-sub': '위', 'padding-right-sub': '오른쪽', 'padding-bottom-sub': '아래', 'padding-left-sub': '왼쪽',
        'border-width-sub': '두께', 'border-style-sub': '모양', 'border-color-sub': '색',
        'border-top-left-radius-sub': '왼쪽 위', 'border-top-right-radius-sub': '오른쪽 위', 'border-bottom-right-radius-sub': '오른쪽 아래', 'border-bottom-left-radius-sub': '왼쪽 아래',
        'transform-rotate-x': '회전 X', 'transform-rotate-y': '회전 Y', 'transform-rotate-z': '회전 Z', 'transform-scale-x': '크기 X', 'transform-scale-y': '크기 Y', 'transform-scale-z': '크기 Z',
        'transition-property-sub': '속성', 'transition-duration-sub': '시간', 'transition-timing-function-sub': '속도 곡선',
        'background-image-sub': '그림', 'background-repeat-sub': '반복', 'background-position-sub': '위치', 'background-attachment-sub': '고정', 'background-size-sub': '크기'
      }
    }
  };
  C.DEVICES = [
    { id: 'desktop', name: 'PC', width: '' },
    { id: 'tablet', name: '태블릿', width: '820px', widthMedia: '992px' },
    { id: 'mobile', name: '모바일', width: '390px', widthMedia: '640px' }
  ];
  C.ISSUES_URL = 'https://github.com/kangsaem/DTMW/issues/new';
  KZ.C = C;

  // 편집기 조각 등록: editor/*.js 가 KZ.part(function (X) {...}) 로 자기를 등록하고, main.js 가 순서대로 실행
  KZ.parts = [];
  KZ.part = function (fn) { KZ.parts.push(fn); };

  // 글꼴 불러오기 HTML: text 안에 이름이 나온 글꼴만 (all=true 면 모두). embed=true 면 local 글꼴을 data URI 로 넣음
  KZ.fontHead = function (text, o) {
    o = o || {};
    var names = Object.keys(C.FONT_SRC).filter(function (n) { return o.all || String(text || '').indexOf(n) >= 0; });
    var g = [], out = [];
    names.forEach(function (n) {
      var v = C.FONT_SRC[n], k = v.slice(0, v.indexOf(':')), x = v.slice(v.indexOf(':') + 1);
      if (k === 'g') g.push('family=' + x);
      else if (k === 'css') out.push('<link rel="stylesheet" href="' + x + '">');
      else if (k === 'local') {
        var src = function (w) {
          var data = o.embed && KZ.site && KZ.site.fonts && KZ.site.fonts[x + '-' + w];
          return data ? 'url(data:font/woff2;base64,' + data + ') format("woff2")' : 'url("' + (o.base || '') + 'fonts/' + x + '-' + w + '.woff2") format("woff2")';
        };
        out.push('<style>@font-face{font-family:\'' + n + '\';src:' + src('regular') + ';font-weight:400;font-style:normal;font-display:swap}@font-face{font-family:\'' + n + '\';src:' + src('bold') + ';font-weight:700;font-style:normal;font-display:swap}</style>');
      }
    });
    if (g.length) out.unshift('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + g.join('&amp;') + '&amp;display=swap">');
    return out.join('\n');
  };

  KZ.themeCss = function (S) {
    var c = S.colors, f = C.FONTS[S.font] || C.FONTS.serif;
    return ':root{--bg:' + c.bg + ';--ink:' + c.ink + ';--sub:' + c.sub + ';--line:' + c.line + ';--accent:' + c.accent + ';--fh:' + f.h + ';--fb:' + f.b + ';--fx:' + (f.x || f.b) + ';--d:' + C.SPEED[S.speed] + 'ms}';
  };
})(window.KZ);
