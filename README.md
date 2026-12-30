# Kinga!!

お正月のミニゲームアプリ。ポチ袋を連打してスコアを競い、その日のランキングに載ります。

https://kinga.y4bu.net/

## 機能

- ポチ袋連打のゲーム（`/game`）とリザルト表示（`/game/result`）
- 今日の TOP5（`/choice`）と、これまでの上位 100 件のランキング（`/ranking`）
- スコアのシェア（`/game/share`）
- 遊び方ページ（`/howto`）

## 設計で考えたこと

- 「多くの人に気軽に触ってもらう」ことを狙い、ユーザー登録やログインを挟まず、開いたらすぐ遊べる構成にしました
- 選択画面のランキングを当日分に絞ることで、実際に遊んでいる人が見える／競える状態を作っています
- スコアとクリック数は Zustand で保持し、リトライ時の状態管理を軽量に済ませています
- お正月にしか遊ばれないので、使わない間に止まらず、管理するパスワードもない Cloudflare の Workers と D1 に載せています

## 技術スタック

| 領域 | 技術 |
| --- | --- |
| 画面 | React + Vite + React Router |
| 型安全なAPI | tRPC + Zod |
| DB / ORM | Cloudflare D1 (SQLite) + Drizzle ORM |
| 状態管理 | Zustand |
| スタイリング | Tailwind CSS |
| 公開先 | Cloudflare Workers |

## 開発

```sh
npm install
npm run db:migrate # 手元の DB にテーブルを作る
npm run dev
```

テーブルを変えるときは、`src/worker/db/schema.ts` を直して `npm run db:generate` を実行します。

## 公開

main にマージしても自動では公開されません。

```sh
npx wrangler d1 migrations apply DB --remote # テーブルを変えたときだけ
npm run deploy
```
