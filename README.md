# IgcDataGrid 行の高さを指定する方法

IgcDataGrid の行の高さを指定するサンプルです。
IgcDataGrid の行の高さは、`row-height` 属性で指定できます。
このサンプルでは、`row-height="20"` を指定して、行の高さを 20 ピクセルにしています。

詳しい解説は、KB 記事「[IgcDataGrid 行の高さを指定する方法](https://kb.jp.infragistics.com/?p=5289)」を参照してください。

## ポイント

- [index.html](index.html): `igc-data-grid` 要素に `row-height="20"` を指定しています。
- [src/DataGridOverview.ts](src/DataGridOverview.ts): IgcDataGrid に表示するデータと列を準備しています。

## 実行方法

このサンプルは、Ignite UI for Web Components 1.2.1 の時点で作られたもので、そのまま保存してあります。
Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm start
```

Node.js 17 以降では、webpack 4 が使う暗号化の機能が OpenSSL 3 で無効になっているため、`npm start` や `npm run build` の前に、次の環境変数の設定が必要です。

```powershell
$env:NODE_OPTIONS = "--openssl-legacy-provider"
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
