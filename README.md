# とりのにわ

たまごをかえして、いろいろな鳥を育てる放置ゲームです。ブラウザだけで動きます。

**遊ぶ： https://gunj0.github.io/tori-no-niwa/**

- 鳥をなでたり、放っておいたりして木の実を集める
- 鳥を長押しすると、3Dの鳥をじっくりなでられる（なでた回数で、なつき度と反応が変わる）
- ごはんをあげて、ひな → 若鳥 → 成鳥に育てる
- ミニゲーム「木の実キャッチ」「ツバメの空の旅」「おしくらことり」で、遊ぶたびに木の実をもらう
- 92種の図鑑をうめる（同じ鳥がかえると★がつく）
- ほうおうに出会うと「うみべ」「しつげん」「ゆきやま」「みなみのしま」「ことりのへや」「きたのうみ」「まち」が開き、新しい鳥71種がむかえられる
- それぞれの場所の鳥がそろうと、伝説の鳥が生まれるようになる（さとやまは16種でよい）
- 閉じているあいだも木の実がたまる（最初は4時間ぶんまで）

進みぐあいはブラウザ内（localStorage）に保存されます。別の端末へは「設定」のコードでうつせます。

## 動かす

ビルドは不要です。`index.html` をブラウザで開いてください。
GitHub Pages では Settings → Pages で「Deploy from a branch」、`main` / `/ (root)` を選びます。

## 中身

| ファイル | 役割 |
| --- | --- |
| `core.js` | ゲームの計算とバランスの数値 |
| `birds.js` | 鳥・たまご・庭の絵（SVG） |
| `flock.js` | 庭の鳥の動き |
| `pet.js` | 長押しで開く、鳥をなでる画面（WebGL） |
| `models.js` | 3Dの鳥を組み立てる部品と、シマエナガ |
| `species.js` | ほかの91種の体形と色 |
| `play.js` | ミニゲームの画面と、木の実キャッチ・空の旅の計算 |
| `puff.js` | おしくらことりの計算と絵 |
| `voice.js` | 鳥の鳴き声（録音の再生と、音の合成） |
| `voices/` | 鳥の声の録音。はじめて鳴くときに読みこむ |
| `music.js` | BGM（楽譜と音の合成） |
| `ui.js` | 画面、操作、保存、音 |
| `tools/version.js` | 読みこむファイルに版番号をつける |
| `test/` | 計算部分のテスト（`node --test`） |

## 変更したら

JS・CSS・アイコンを変えたら、公開する前に `node tools/version.js` を実行します。
`index.html` の `?v=…` が更新され、古いファイルが混ざらなくなります。忘れると `node --test` が失敗します。

## 鳥の声の出典

公開されている録音を短く切り、雑音をへらし、音量をととのえて使っています。録音の利用条件は、それぞれの表示にしたがいます。

| 鳥 | 録音した人 | 利用条件 |
|---|---|---|
| スズメ | [Aurelijus Narbutas](https://www.inaturalist.org/observations/369574028) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| ウグイス | [W Rao](https://www.inaturalist.org/observations/228581320) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| ウグイス | [Jnn](https://commons.wikimedia.org/wiki/File:Uguisu5740_cu.ogg) | [CC BY 2.1 JP](https://creativecommons.org/licenses/by/2.1/jp/) |
| フクロウ | [Antti Latikka](https://www.inaturalist.org/observations/134322641) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| マガモ | [Pavel Borodin](https://www.inaturalist.org/observations/185026410) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| キバタン | [insiderelic](https://www.inaturalist.org/observations/261822181) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
