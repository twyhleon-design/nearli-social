Feature: Moderation and private beta safeguards
 Scenario: Non-admin opens staff page
  Given a signed-in user not listed in private.nearli_moderators
  When the user calls nearli_staff_status
  Then it returns false
  And the user cannot fetch nearli_staff_queue
 Scenario: Moderator reviews a profile
  Given an authenticated moderator and a pending adult profile not owned by that moderator
  When the moderator submits decision=approve and a note
  Then profile approved=true and review_status=approved
  And a moderation audit entry is created
 Scenario: Moderator reviews meetup
  Given plan pending and organizer approved
  When moderator approves plan
  Then status becomes approved and the activity is visible to eligible signed-in users
 Scenario: Moderator enforces abuse report
  Given an abuse report with target user
  When moderator marks report actioned
  Then the user profile loses approval and their public activities close
  And the decision is saved in the audit log
 Scenario: Public Beta
  Given the moderation operational gate is not fully enabled
  When a visitor opens /beta
  Then user signup and live data remain gated
