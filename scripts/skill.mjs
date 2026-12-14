import { manifestFor } from '../src/config.mjs';

export async function skillFor(config) {
  const manifest = manifestFor(config);
  const capability = manifest.capabilities[0].id;
  const request = `"$XANGI_CLI" tool extension_request --id ${config.id} --capability ${capability}`;
  const sections = [];
  if (config.features.ui) {
    sections.push(`
## 画面を開く

manifestはcapability \`${capability}\`の画面入口として\`/ui\`を宣言する。利用先本体の拡張ナビゲーションから開く。管理用の認証情報をブラウザのURLへ含めない。`);
  }
  if (config.features.device) {
    sections.push(`
## デバイスからメッセージを送る

本体の\`/api/devices/${config.id}/message\`でデバイス入口を利用できる。設定済みデバイスから専用のBearerを使い、JSON \`{"text":"hello"}\`を送る。サンプルは受信確認だけを返す。管理用サービストークンで代用せず、利用者の依頼なしに実デバイスの通信を送らない。`);
  }
  if (config.features.ai) {
    sections.push(`
## AIへ依頼する

状態には実効のAI接続先と担当が含まれる。確認してから、利用者が依頼したテキストを設定済みの接続先・担当へ送る。

\`\`\`sh
${request} --path /api/ai --method POST --body-json '{"message":"カウンターの例を要約してください"}'
\`\`\`

結果の\`response\`に最終応答が入る。途中の出力を成功扱いせず、失敗はそのまま報告する。timeoutしたAI依頼を自動で再送しない。`);
  }
  const name = `xs-${config.id.replace(/[.-]+/g, '-').replace(/^xangi-/, '')}`;
  const description = JSON.stringify(
    `xangi拡張${config.id}の状態取得・カウンター更新${config.features.ai ? '・利用者の依頼によるAI実行' : ''}を行う。この拡張を対象とする操作依頼で使う。`
  );
  return `---
name: ${name}
description: ${description}
---
<!-- npm run configure で上書きされます。編集方法は拡張リポジトリの skills/README.md を参照してください。 -->

# ${config.id}を操作する

利用者の依頼範囲で、導入済みの\`${config.id}\`拡張の状態を確認・操作する。

## xangi経由で操作する

利用先instanceから案内されたCLIの絶対パスを使う。以下の\`"$XANGI_CLI"\`はそのパスへ置換するか、同名のシェル変数へ設定する。操作前に現在のhelpを確認する。

\`\`\`sh
"$XANGI_CLI" tool help extension_request
${request} --path /api/status
\`\`\`

データを変更する前に、返された\`id\`・\`features\`・カウンターを確認する。拡張が未登録・停止中、またはリクエストが失敗した場合はエラーを報告し、CLIのhelpからセットアップ・状態の確認方法を調べる。依頼なしに登録・再起動したり、別instanceを変更したりしない。
管理用の認証は本体が扱う\`extension_request\`を使う。サービストークンを読み出したり、内部ポートへ直接接続したりしない。

## カウンターを更新する

依頼された場合、永続化されるカウンターを1回増やす。

\`\`\`sh
${request} --path /api/counter --method POST --body-json '{}'
\`\`\`

返されたカウンターを確認する。更新がtimeoutした場合は、再試行の前に状態を取得する。すでに更新が適用されている可能性がある。
${sections.join('\n')}

## 結果を報告する

実行した操作と確認できた結果、エラー、実機・実AIで未確認の範囲を報告する。スキルが利用可能でも、公開・外部送信・設定変更・無関係な操作の許可にはならない。
`;
}
