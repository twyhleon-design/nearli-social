# Nearli v2.6 — closed QA event lifecycle
Primary loop: activity-first local 48-hour invite -> interest -> organizer accepts -> consent-based chat.
Changes delivered:
- Participant can withdraw own pending/accepted interest via authenticated RPC; status='withdrawn'. Final until new event.
- Organizer can close own pending/approved activity via authenticated RPC; cannot close someone else's.
- Chat writes allowed only for approved plan, accepted interest, within 24 hours after activity starts, and without mutual blocks.
- Server throttle: maximum 12 messages per rolling 60 seconds per sender with DB advisory transaction serialization.
- QA Lab offers buttons and lightweight 8-second message polling; no auto-open registration.
- RWD QA selector includes QA Lab; no physical device test performed.
Database still applies six QA-only restrictive RLS policies. No public open beta until external age verification and staffed moderation.
Evidence: rollback transaction validated 12 allowed + 13th denied, withdrawal, post-withdraw denial, owner close. Remaining: real browser two-account test, expired case, revoke-negative, performance under load.
