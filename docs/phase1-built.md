# Phase 1 作成済みカスタマイズ（2026-12-02）

すべてアップデートセット「PoC-Phase1 Customer-like customizations」に記録。作成はバックグラウンドスクリプト経由（理由: クラシックフォームの自動操作がJSエラーで不安定だったため）。

| # | 種別 | 対象 | 変更内容 | 戻し方の要点 |
|---|---|---|---|---|
| 7 | 新規 | incident.u_business_impact（選択肢 1 High / 2 Medium / 3 Low）、BR「PoC: Auto-assign by business impact」（before insert/update, order 150） | 影響度が入り割り当てグループが空のとき、High はカテゴリで Network / Hardware / Software / Database、その他は Service Desk に割り当て | 新規レコードの削除 |
| 1 | OOB変更 | incident フォーム（Default view） | 「Business context」セクションを追加（u_business_impact、business_service、service_offering、cmdb_ci）。項目追加時に自動で入ったメイン部の u_business_impact は除去 | フォームレイアウトのバックアウト |
| 2 | OOB変更 | BR mark_resolved | 末尾に「影響度Highが解決されたら作業メモを残す」処理を追記 | スキップレコードでOOBに戻す |
| 3 | OOB変更 | ACL incident write（deny-unless 型、ロールなし） | 条件「影響度がHigh以外、または自分のグループが担当」を追加（元は条件なし） | 条件を空に戻す |
| 4 | OOB変更 | UIアクション Resolve（resolve_incident） | 影響度Highは admin か担当グループのメンバーだけが解決できる条件を追加 | スキップレコードでOOBに戻す |
| 5 | OOB変更 | UIポリシー「Show and make Parent incident mandatory if Resolution code is Duplicate」 | 条件を Duplicate または Resolved by problem に拡張 | 条件を戻す |
| 9 | 新規 | SLA定義「PoC: High business impact resolution (8h)」 | 影響度Highで開始、解決/クローズで停止、保留で一時停止、8-5 weekdays | 新規レコードの削除 |
| 6 | OOB変更 | カタログ Standard Laptop | 説明文に追記、変数 poc_cost_center（必須）と poc_business_justification を追加 | 説明文を戻し変数を削除 |
| 10 | 新規 | Scripted REST「PoC Incident Summary」GET /api/2330229/poc_incident/summary | 有効なインシデントを影響度別に件数集計して返す | 新規レコードの削除 |
| 11 | OOB変更 | SOW（view: sow）のインシデント「Impact」セクション | u_business_impact を追加 | 要素の削除 |

| 8 | 新規＋OOB変更 | フロー「PoC Laptop two-stage approval」（Service Catalogトリガー）と Standard Laptop の紐付け | 1段目: 依頼者の上長が承認。承認されたら2段目: Hardware グループの誰かが承認。Standard Laptop のフローを OOB の「Service Catalog item request」から差し替え（元の履行タスク作成はなくなる） | 紐付けを元のフローに戻し、フローを無効化 |

未着手: #12 SDKスコープアプリ（Mac mini）。

## 気づいたこと（実証の材料）

- **スクリプトで作ったフォーム変更はアップデートセットに一部しか記録されなかった。** sys_ui_element をGlideRecordで直接追加すると、セクション単位の「Form Layout」が記録されない。GlideUpdateManager2().saveRecord() で明示的に記録して解決（新セクション、メイン、SOWのImpact、フォームのセクション順の4件）。顧客環境でも「画面以外の手段で入れた変更が移送・切戻しから漏れる」典型例になる。
- 最終的なアップデートセットの記録は20件前後（種類: 辞書、選択肢、ラベル、BR×2、ACL、UIアクション、UIポリシー、SLA、カタログ、変数×2、フロー、REST×2、フォーム系×4）。

別セット: ATF Test Generator and Cloud Runner のインストール記録は「PoC-Phase0 Tooling (do not back out)」へ移動済み（カスタマイズをバックアウトしてもツールが消えないように）。

既知のノイズ: インシデント作成時に OOB 由来の「Invalid query ... caused_by」等のログが出る。カスタムBRなしでも出ることを確認済み（ベースライン）。

## #12 SDKスコープアプリ（2026-12-02、Mac上のClaude Code）

- アプリ: PoC Upgrade Guard、スコープ `x_2330229_pocguard`、sys_app sys_id `327a92d5780c458b91a4649945f1336f`。ソースは `sdk-app/`（ServiceNow SDK 4.14.3、Fluent）。
- v1.0.0（タグ `sdk-v1.0.0`）: テーブル `x_2330229_pocguard_request`（short_description、business_impact 1/2/3）、BR「PoC Guard: Flag high business impact」（before insert/update、影響度1で short_description に "[HIGH] " を付与）、ロール `x_2330229_pocguard.user`＋read/create/write ACL、ATF テスト「PoC Guard: High business impact is flagged」（sys_id d4ce5469272f45c1bfa87f5234add89f）。
- v1.1.0（タグ `sdk-v1.1.0`）: 項目 `escalated`（真偽値）を追加、BR が影響度1・2で escalated=true を設定。テストに Medium ケースと escalated の検証を追加。
- 両バージョンとも `now-sdk install` でデプロイし、`now-sdk cicd test run` で ATF 合格。
- 切戻し手段（候補）: (a) `git checkout sdk-v1.0.0` → build → install（v1.1 で増えた項目が残るかは未検証）、(b) install 時に出力された rollback context（v1.1.0: da7771d383b09b10beb29630ceaad3cd）、(c) `now-sdk install --reinstall`。どれが効くかは次の切戻し計測で確認する。
- 注意: この Mac には別インスタンス（dev315060）の SDK 認証が既定として登録されていた。`now-sdk init` がそちらにログインを試みたが、dev315060 は既に廃棄済みのインスタンス（Yoshi 確認、2026-12-02）なので影響なし。以降は `--auth pdi` を明示し、既定も pdi に切り替わっている。
