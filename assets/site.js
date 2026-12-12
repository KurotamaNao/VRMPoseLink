// VRMPoseLink 使い方wiki：上のバー・左の目次・前へ/次へ・スクショ枠を、どのページにも同じように付ける。
// ページの順番と名前は、ここ（PAGES）だけで決める。ページを足すときはここに1行足す。
// 各ページは <body data-lang="ja" data-page="obs"> のように、言語とページのIDを書いておく。

const PAGES = [
  { id: 'index',     ja: 'VRMPoseLinkとは',            en: 'What is VRMPoseLink',          descEn: 'Overview and what you can do', descJa: 'アプリの概要とできること' },
  { id: 'start',     ja: 'はじめかた',                  en: 'Getting started',               descEn: 'Requirements, installation, the Windows warning and loading a model', descJa: '動作環境・インストール・警告画面・モデルの読み込み' },
  { id: 'basics',    ja: 'ポーズの動かし方（基本操作）', en: 'How to pose (basics)',                 descEn: 'Moving and rotating parts, camera and light controls', descJa: '部位をつかんで動かす・回す、カメラとライトの操作' },
  { id: 'vrma',      ja: 'VRMAのポーズを読み込む',      en: 'Loading VRMA poses',            descEn: 'Load a pose from a pose pack and adjust it', descJa: '配布されているポーズを読み込んで調整する' },
  { id: 'layout',    ja: '画面を使いやすくする',        en: 'Arranging the screen',          descEn: 'Panels, floating windows and top-left buttons', descJa: '右の欄と小窓の切り替え、左上のボタン' },
  { id: 'pose',      ja: 'ポーズの設定',                en: 'Pose settings',                 descEn: 'Preset poses, hand shapes, hair strands, advanced', descJa: '決まったポーズ・手の形・髪の房・こまかい設定' },
  { id: 'face',      ja: '目線・表情',                  en: 'Gaze & expressions',            descEn: 'Look at camera, expressions, blink handling', descJa: 'カメラ目線・表情・まばたきの補正' },
  { id: 'camera',    ja: 'カメラ設定',                  en: 'Camera settings',               descEn: 'Focal length, roll, face perspective correction', descJa: '焦点距離・傾き・顔パース補正' },
  { id: 'effects',   ja: '演出',                        en: 'Effects',                       descEn: 'Wind, light, shadows, depth of field, rim light, particles', descJa: '風・ライト・影・ぼかし・リムライト・パーティクル' },
  { id: 'display',   ja: '画面の見た目',                en: 'Appearance',                       descEn: 'Aspect ratio, background color and image', descJa: '画面の比率・背景の色・背景の画像' },
  { id: 'objects',   ja: '3Dオブジェクト',              en: '3D objects',                    descEn: 'Collision cubes, breath vapor, steam', descJa: '当たりキューブ・吐息・湯気' },
  { id: 'bookmarks', ja: 'しおり・履歴・クイックカメラ', en: 'Bookmarks, history & quick cameras',  descEn: 'Save and recall poses and views', descJa: '作ったポーズや視点の記録と呼び出し' },
  { id: 'save',      ja: '保存と書き出し',              en: 'Saving & exporting',            descEn: 'Projects, images (PNG), poses (VRMA), transfer settings', descJa: 'プロジェクト・画像（PNG）・ポーズ（VRMA）・設定の引っ越し' },
  { id: 'obs',       ja: 'OBSに映す',                   en: 'Showing it in OBS',             descEn: 'Browser source, background, studio mode', descJa: 'ブラウザソースの設定・背景・スタジオモード' },
  { id: 'tracking',  ja: 'トラッキング（Webカメラ・VMC）', en: 'Tracking (webcam & VMC)',    descEn: 'Webcam, microphone, VSeeFace, expression keys', descJa: 'Webカメラ・マイク・VSeeFaceなどによる操作、表情キー' },
  { id: 'vmc',       ja: 'VMC対応ソフトへ送る',         en: 'Sending to VMC apps',           descEn: 'Send your pose to VSeeFace and similar software', descJa: '作ったポーズをVSeeFaceなどへ送信する' },
  { id: 'keys',      ja: 'キー設定',                    en: 'Keyboard shortcuts',            descEn: 'Default keys and how to change them', descJa: 'キーの一覧（初期設定）と変更方法' },
  { id: 'license',   ja: 'ライセンス',                  en: 'License',                       descEn: 'Entering a license key', descJa: 'ライセンスキーの入れ方' },
  { id: 'faq',       ja: 'よくある質問',                en: 'FAQ',                           descEn: 'What to check when something does not work', descJa: 'うまく動作しないときの確認事項' },
  { id: 'changes',   ja: '更新履歴',                    en: 'Changelog',                     descEn: 'Changes in each version', descJa: 'バージョンごとの変更点' },
  // group を付けたページからは、目次で別の段落になる（番号なし）
  { id: 'glossary',  ja: '用語集',                      en: 'Glossary',                      descEn: 'Streaming, VRM, tracking and camera terms', descJa: '配信・VRM・トラッキング・撮影の言葉', group: { ja: 'これからVTuberを始める方へ', en: 'For new VTubers' } },
];

const UI = {
  ja: { sub: '使い方', menu: '目次', first: 'このページの要点', prev: '前へ', next: '次へ', shot: 'ここにスクショ', foot: '© 2026 KurotamaNao' },
  en: { sub: 'Guide', menu: 'Menu', first: 'Key points', prev: 'Previous', next: 'Next', shot: 'Screenshot goes here', foot: '© 2026 KurotamaNao' },
};

(function () {
  const body = document.body;
  const lang = body.dataset.lang === 'en' ? 'en' : 'ja';
  const pageId = body.dataset.page || 'index';
  const t = UI[lang];
  const file = (id) => `${id}.html`;
  const idx = Math.max(0, PAGES.findIndex((p) => p.id === pageId));

  // 上のバー
  const head = document.createElement('header');
  head.className = 'site-head';
  head.innerHTML = `
    <button class="menu-btn" type="button">☰ ${t.menu}</button>
    <a class="logo" href="${file('index')}"><img src="../assets/icon.svg" alt="">VRMPoseLink<span>${t.sub}</span></a>
    <div class="spacer"></div>
    <nav class="lang">
      <a href="../ja/${file(pageId)}" class="${lang === 'ja' ? 'on' : ''}">日本語</a>
      <a href="../en/${file(pageId)}" class="${lang === 'en' ? 'on' : ''}">English</a>
    </nav>`;
  head.querySelector('.menu-btn').addEventListener('click', () => body.classList.toggle('menu-open'));

  // 左の目次
  const side = document.createElement('nav');
  side.className = 'side';
  // 番号は、最初の group までのページにだけ付ける
  const firstGroup = PAGES.findIndex((p) => p.group);
  const numbered = (i) => i > 0 && (firstGroup < 0 || i < firstGroup);
  side.innerHTML = `<ol>${PAGES.map((p, i) => `${p.group ? `
    <li class="group">${p.group[lang]}</li>` : ''}
    <li><a href="${file(p.id)}" class="${i === idx ? 'on' : ''}"><span class="num">${numbered(i) ? i : ''}</span>${p[lang]}</a></li>`).join('')}</ol>`;

  // 本文をまとめて、目次の横に置く
  const main = document.querySelector('main') || document.createElement('main');
  main.classList.add('content');
  const layout = document.createElement('div');
  layout.className = 'layout';
  layout.append(side, main);
  body.prepend(head, layout);

  // 「まずはこれだけ」の囲みに見出しを付ける（<div class="first"> と書くだけでよい）
  for (const f of main.querySelectorAll('.first:not(.plain)')) {
    const h = document.createElement('p');
    h.className = 'first-title';
    h.textContent = t.first;
    f.prepend(h);
  }

  // トップページの目次カード（<ul class="cards" data-auto> があれば中身を作る）
  const cards = main.querySelector('ul.cards[data-auto]');
  if (cards) {
    cards.innerHTML = PAGES.slice(1).map((p, i) => `${p.group ? `
      <li class="group">${p.group[lang]}</li>` : ''}
      <li><a href="${file(p.id)}"><b>${numbered(i + 1) ? `${i + 1}. ` : ''}${p[lang]}</b><span>${lang === 'ja' ? p.descJa : p.descEn}</span></a></li>`).join('');
  }

  // 前へ・次へ
  const prev = PAGES[idx - 1], next = PAGES[idx + 1];
  const pager = document.createElement('div');
  pager.className = 'pager';
  if (prev) pager.innerHTML += `<a class="prev" href="${file(prev.id)}"><small>← ${t.prev}</small>${prev[lang]}</a>`;
  if (next) pager.innerHTML += `<a class="next" href="${file(next.id)}"><small>${t.next} →</small>${next[lang]}</a>`;
  main.append(pager);
  const foot = document.createElement('p');
  foot.className = 'site-foot';
  foot.textContent = t.foot;
  main.append(foot);

  // スクショ枠：<figure class="shot" data-src="../images/ja/obs-1.png" data-what="説明">
  // 画像ファイルがあれば表示する。まだないときは、ふだんは枠ごと出さない。
  // URLの最後に ?shots を付けたときだけ「ここにスクショ」とファイル名を出す（撮る場所を確かめる用）
  const showShots = new URLSearchParams(location.search).has('shots');
  if (showShots) {
    for (const a of document.querySelectorAll('a[href$=".html"], a[href*=".html#"]')) {
      const [path, hash] = a.getAttribute('href').split('#');
      a.setAttribute('href', `${path}?shots${hash ? '#' + hash : ''}`);
    }
  }
  // タブのアイコン
  if (!document.querySelector('link[rel="icon"]')) {
    const ic = document.createElement('link');
    ic.rel = 'icon'; ic.type = 'image/svg+xml'; ic.href = '../assets/icon.svg';
    document.head.append(ic);
  }
  for (const fig of main.querySelectorAll('figure.shot')) {
    const src = fig.dataset.src;
    const what = fig.dataset.what || '';
    const cap = fig.querySelector('figcaption');
    const img = new Image();
    img.alt = what;
    img.onerror = () => {
      if (!showShots) { fig.remove(); return; }
      const ph = document.createElement('div');
      ph.className = 'ph';
      ph.innerHTML = `<b>${t.shot}</b><span></span><code></code>`;
      ph.querySelector('span').textContent = what;
      ph.querySelector('code').textContent = src.replace(/^\.\.\//, '');
      img.replaceWith(ph);
    };
    img.src = src;
    fig.insertBefore(img, cap);
  }

  // 目次のリンクを押したら（スマホで）目次を閉じる
  side.addEventListener('click', (e) => { if (e.target.closest('a')) body.classList.remove('menu-open'); });
})();
