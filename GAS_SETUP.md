# KOUJOU オンライン共有サーバーの準備

このリポジトリの `Code.gs` は、Google Apps Script から呼び出す共有保存サーバーです。
**まだGitHub Pagesだけではオンライン同期しません。** Apps Script側にゲーム本体も置いて実行する必要があります。KOUJOU本体は `flow.html` をApps ScriptのHTMLファイルとして追加してください。

## セットアップ

1. https://script.google.com/ を開き、新しいプロジェクトを作成。
2. 最初からある `コード.gs` の中身を、このリポジトリの `Code.gs` の内容に置き換える。
3. 「＋」→「HTML」を選び、ファイル名を `index` にする。`flow.html` の中身をすべて貼り付ける。
4. 次の関数をコード.gsの末尾に追加する。

```js
function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("KOUJOU")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
```

※上記の doGet は、Code.gs内にある案内用 doGet と置き換えてください（doGetを2つ作らない）。

5. 「デプロイ」→「新しいデプロイ」→種類「ウェブアプリ」。
6. 実行ユーザーは「自分」、アクセスできるユーザーは共有相手に合わせて選択。全員で遊ぶ場合は「全員」になります。
7. デプロイして表示されたウェブアプリURLを開き、Google Driveへのアクセスを許可する。
8. **そのウェブアプリURLを参加者全員に共有**する。GitHub Pagesの `flow.html` を開いただけでは同期されません。

## 大事な注意

- これは同じワールドデータを共有するための保存基盤です。現状のKOUJOU本体は15秒ごとの保存で、配置・研究・資金など保存対象の共有が中心です。ベルト上のアイテムの移動や機械の内部進行をリアルタイム共有する同期処理は、まだ本体に組み込まれていません。
- 参加者が同時に操作すると、保存タイミングによって一方の変更が上書きされる可能性があります。複数人で本格的に同時編集する前に、ゲーム本体側の同期処理が必要です。
- 「全員」公開では、URLを知っている人がワールドにアクセスできます。知らない人にURLを公開しないでください。
- `resetSharedWorld` は共有ワールドを消す管理用関数です。通常は実行しないでください。
