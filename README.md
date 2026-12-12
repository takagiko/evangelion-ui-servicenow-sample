# Evangelion UI で比べる ServiceNow の Lux と Direct UI Page

同じ React 部品とダミーデータを使った監視ダッシュボードを、ServiceNow の2つの構成で動かすサンプルです。Stat Tile、Status Plate、Countdown を使い、`Normal` と `Degraded` を切り替えられます。Countdown は開始・一時停止・再開・リセットに対応し、残り時間を 0.01 秒の桁まで表示します。

| サンプル | 動作環境 | React のマウント先 | スタイルの適用先 |
| --- | --- | --- | --- |
| [Lux](lux-hello/src/lux/pages/monitor/page.js) | ローカル Lux 開発サーバー | 7つの Web Component の内部 | 各 Shadow Root |
| [Direct UI Page](eva-direct-ui/src/fluent/monitor.now.ts) | ServiceNow インスタンスの `.do` ページ | 画面全体で1つの React Root | ページ全体 |

両版は [シナリオ定義](lux-hello/src/lux/pages/monitor/scenarios.js) と [React 部品](lux-hello/src/lux/pages/monitor/evangelion/) を共有しています。監視値は試験用の固定データです。

## 準備

Node.js 24.14.1 以降、pnpm 10、npm、ServiceNow SDK 4.14.2 を使用します。SDK はそれぞれのプロジェクトの依存関係からインストールされます。

リポジトリのルートで、対象インスタンスのアプリケーション会社コードを設定します。例の `1234567` はインスタンスの `sn_appauthor.all_company_keys` で確認したコードに置き換えてください。サンプル用に2つのスコープと新しいスコープ ID を設定します。

```sh
node scripts/configure-scope.mjs 1234567
```

## Lux 版

```sh
cd lux-hello
pnpm install --frozen-lockfile
pnpm exec now-sdk auth --add https://YOUR-INSTANCE.service-now.com --type basic --alias demo
pnpm run dev --auth demo
```

CLI が表示したローカルのアドレスで `/aiux/lux-hello/monitor` を開きます。ビルドだけを確認する場合は `pnpm run build` を実行できます。

## Direct UI Page 版

SDK の認証エイリアス `demo` を登録した状態で、リポジトリのルートから次のコマンドを実行します。

```sh
cd eva-direct-ui
npm ci
npm run build
npm run deploy -- --auth demo
```

インストール後、既存の `admin` ロールで `https://YOUR-INSTANCE.service-now.com/x_<会社コード>_evamon_monitor.do` を開きます。上の例なら `/x_1234567_evamon_monitor.do` です。

## 出典

- [Evangelion UI](https://www.ff.bio/ui/evangelion) by Soham Waychal。[再利用した部品とスタイルの MIT ライセンス](lux-hello/src/lux/pages/monitor/evangelion/LICENSE)
- ボタンと入力欄の実装に使う [UI SDK の Apache 2.0 ライセンス](lux-hello/src/lux/pages/monitor/evangelion/LICENSE.ui-sdk)
- [ServiceNow の UI Page API](https://www.servicenow.com/docs/r/application-development/servicenow-sdk/fluent-ui-page-api.html) · [ServiceNow の Lux 概要](https://www.servicenow.com/docs/r/application-development/exploring-lux.html)
