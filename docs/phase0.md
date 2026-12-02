# Phase 0 記録（PDI準備）

確認日: 2026-12-02（JST 10:35〜10:45ごろ）。値はすべてPDI上で実際に確認したもの。

## PDIの状態

| 項目 | 値 | 確認方法 |
|---|---|---|
| インスタンス | dev497925 | stats.do |
| ビルド | Australia / glide-australia-02-11-2026__patch7-09-17-2026（ビルド日 2026-10-06） | stats.do |
| 既存ATFテスト | 171件（うち有効32件）。名前に "Quick Start" を含むものは0件 | sys_atf_test |
| 作業中アップデートセット（作業前） | Default（global）のみ | sys_update_set |

## ATF関連プロパティ（変更前）

| プロパティ | 変更前 | 変更後 |
|---|---|---|
| sn_atf.runner.enabled（テスト実行の有効化） | false | **true**（2026-12-02 01:39 UTC） |
| sn_atf.schedule.enabled（スケジュール実行） | false | false（未変更。必要になったら変える） |
| sn_atf.headless.enabled（ヘッドレスランナー） | false | false（未変更） |
| sn_atf.screenshots.mode | enabledAll | 未変更 |

戻し方: プロパティを false に戻すだけ。privateプロパティなのでアップデートセットには入らない。

## 作ったもの

- アップデートセット **PoC-Phase1 Customer-like customizations**（global、作業中、admin のカレントに設定）。Phase 1 のカスタマイズは全部ここに入れ、Brazil前にXMLエクスポートして切戻しの元にする。

## ATF Test Generator and Cloud Runner

| 項目 | 値 |
|---|---|
| ストア上の名前 / スコープ | ATF Test Generator and Cloud Runner / sn_atf_tg |
| 最新版 | 3.2.1（企画書執筆時の 3.1.1 より新しい） |
| 価格区分 | free |
| block_install | false（インストール画面上はブロックされていない） |
| インストール状態 | **インストール済み**（2026-12-02 01:50:10 UTC に開始、01:50:49 UTC に完了記録。約40秒） |
| Brazil対応 | ストアの互換表示は Australia / Brazil / Yokohama / Zurich |
| 並列数 | 画面表示「2 concurrent Cloud Runner browsers」 |
| 利用可否 | インストール直後は「認証設定中。24時間以内に終わらなければサポートへ」と表示され、まだ生成できない（01:53 UTC、03:24 UTC 時点とも同じ。07:25 UTC はブラウザが応答せず確認できず） |

インストールは通った。Cloud Runnerで実際に生成・実行できるかは、認証設定（mTLSと思われる、推測）の完了待ち。

関連: ATF troubleshooting agent（sn_atf_assist 1.0.6）は paid / block_install=true で入らない。

## アクセス経路のメモ

- クラウドのClaude環境からは *.service-now.com へ直接通信できない（プロキシで403）。
- PDI操作はYoshiのChrome（ログイン済みセッション）経由で行う。認証情報はリポジトリに入れない（.env は .gitignore 済み）。
