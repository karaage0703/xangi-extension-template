日本語 | [English](README.en.md)

# 拡張操作用スキル

[extension-operations/SKILL.md](extension-operations/SKILL.md)は、エージェントがこの拡張の状態取得・カウンター更新を行うための操作手順です。有効な機能に応じて、画面・デバイス入口・AI依頼の案内も含みます。操作には利用先xangiの`extension_request`を使います。

スキルの説明と本文は、他の拡張と合わせて日本語で生成します。`name`・拡張ID・capability・APIパスは機械処理用の識別子を保持します。

## 生成・カスタマイズ

コピー先の拡張リポジトリのルートで`npm run configure -- ...`を実行すると、拡張ID・capability・有効機能に合わせてSKILL.mdを生成します。configureはこのREADMEを変更しません。

再設定を繰り返す場合は [生成処理](../scripts/skill.mjs) を編集して再生成します。`configure` はリポジトリ内のスキルを上書きします。

## 製品専用のスキルを直接管理する場合

1. `scripts/configure.mjs` からスキルの生成・書き込み・出力案内を外し、参照がなくなった `scripts/skill.mjs` を削除します。設定とmanifestの再生成も不要なら、呼び出し元を確認してconfigureコマンドも整理します。
2. 初期設定で生成した `SKILL.md` を手編集し、カウンターの例を製品の操作に置き換えます。frontmatter 直後の上書きに関する注意コメントを削除します。導入済みのスキルは移動しません。
3. 生成を前提にしたテストと導入手順を更新します。スキル名、拡張ID、capability、APIパスを実装と照合し、`npm test` と `npm run build` を実行します。

## 導入・更新

利用先workspaceへは`extension-operations/`の内容を、生成ファイルのfrontmatterの`name`に対応するディレクトリへ配置します。拡張の登録だけではスキルは導入されません。

配置先・同名衝突の確認、エージェントでの再検出、状態取得による確認、設定変更後の更新は[セットアップの導入手順](../XANGI_SETUP.md#操作用スキルの導入)を参照してください。このREADMEはリポジトリ内の案内で、操作スキルの導入時にコピーする必要はありません。
