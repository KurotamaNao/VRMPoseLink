# VRMPoseLink 使い方wiki

公開先：https://kurotamanao.github.io/VRMPoseLink/ （GitHub Pages、リポジトリ KurotamaNao/VRMPoseLink）

## フォルダ

| 場所 | 中身 |
|---|---|
| 場所 | アプリのフォルダの中の `VRMPoseLink_wiki\`（本体のgitには入らない・自分のgitで管理） |
| `ja/` | 日本語のページ |
| `en/` | 英語のページ（日本語が固まってから） |
| `assets/style.css` | 見た目（白系） |
| `assets/site.js` | 上のバー・左の目次・前へ/次へ・スクショ枠。**ページの順番と名前はここの `PAGES` で決める** |
| `images/ja/` `images/en/` | スクショ |

## スクショの入れ方

- 自分用の撮影リスト：`shots.html`（公開しない）。撮るもの・ファイル名・入っているかが一覧で見られる。
  ページの文章を足したら `python tools/make_shots_list.py` で作り直す。
- ファイル名どおりの PNG を `images/ja/` に置くと、wikiのページに画像が出る。
- 画像がまだない枠は、ふだんは出さない。URLの最後に `?shots` を付けたときだけ「ここにスクショ」の枠が出る（例：`ja/obs.html?shots`）。

## 確かめ方

`index.html` をダブルクリックすると、ブラウザで見られます（ネットにつながなくても見られます）。

## 書くときの決まり

- キー操作は、アプリのキー設定の最初の設定（`../js/keymap.js`（本体））に合わせる
- 画面の言葉は、アプリに出ている言葉どおりに書く
- 「漫画パース」は「顔パース補正」（英語：Face perspective correction）に名前が変わった

## 更新履歴（changes.html）
- もとはアプリのリポジトリの `更新履歴.md`（新しい版をいちばん上に書き足す）。
- 書き足したら、wikiのフォルダで `python tools/make_changes.py` を動かすと、`ja/changes.html`（日本語の行）と `en/changes.html`（英語の行）が作り直される。直接は書きかえない。
- ファイル名 `changes.html` はアプリの「バージョン情報」のリンク先なので変えない。

## 英語ページ（en/）
- 英語の本文は `tools/en_src1.html` `tools/en_src2.html` に書いてあり、`python tools/make_en_pages.py` で `en/*.html` を作る（changes.html は make_changes.py が作る）。
- 画面の言葉は、アプリの英語表示（本体の `js/lang/en.js`）に合わせる。例：右の欄は Pose / Gaze & expressions / Camera / Effects / 3D objects / Appearance、左上のボタンは “Add to top-left buttons”。
- 日本語ページを直したら、英語の本文も同じところを直す。
