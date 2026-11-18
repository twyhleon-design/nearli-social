# Nearli v2.7 — BDD 驗收實績
檢查範圍：Supabase 專用專案 ctxswcmhpnbfovudnbsi；PostgreSQL RLS；2026-11-18。

## 已執行（PASS 10/10）
| 情境 | 期望 | 觀察 | 結果 |
|---|---|---|---|
| accepted participant sees 3h-started plan | 1 row | 1 | PASS |
| accepted participant sees 25h-expired plan | 0 rows | 0 | PASS |
| accepted participant sends during 24h window | 1 message | 1 | PASS |
| accepted participant sees their interest | 1 row | 1 | PASS |
| expired plan rejects new message | denied | denied | PASS |
| future approved plan visible | 1 row | 1 | PASS |
| outsider cannot see started plan | 0 rows | 0 | PASS |
| outsider cannot read messages | 0 rows | 0 | PASS |
| blocked counterpart cannot see plan | 0 rows | 0 | PASS |
| blocked counterpart cannot read messages | 0 rows | 0 | PASS |

執行方式：交易式 SQL 實測；建立三個臨時授權 QA 帳號、名片、活動、邀約、訊息及封鎖，並以 authenticated role + 模擬 JWT sub 驗證每一組結果；最後 ROLLBACK。這是資料庫層實測，不是瀏覽器自動化。

## Previous verified tests
- v2.5: 2 approved profiles, approved plan, accepted interest, chat message in transaction
- v2.6: withdraw, close, 12 messages/minute limiter (13th rejected), blocked/unauthorized accesses
- v2.7: started event visibility adjusted; unrelated users remain excluded

## Pending
- Real mobile dual-account login and complete user journey
- Session expiry / refresh and browser offline/reconnection flows
- Actual moderation workload and response SLA
- Genuine age/identity verification and data privacy readiness
- Native iPhone/iPad application and App Store device test

## Release gate
HOLD. Real-person public onboarding remains disabled. All six core tables retain QA-only restrictive RLS. Database and browser test results must not be conflated.
