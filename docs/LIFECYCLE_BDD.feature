Feature: Nearli v2.6 invitation lifecycle and anti-abuse
  Background:
    Given private beta remains closed
    And users A and B are approved closed-QA participants
    And event and interest are approved by a different moderator
  Scenario: A participant withdraws their interest
    When participant B calls nearli_withdraw_interest with own interest ID
    Then status becomes withdrawn
    And neither participant can create new chat messages for that interest
  Scenario: Nonparticipant may not withdraw another user
    When another user calls nearli_withdraw_interest for B's interest ID
    Then the operation fails with a permission or input error
  Scenario: Organizer cancels an activity
    When organizer A calls nearli_close_own_plan
    Then activity becomes closed
    And both sides lose permission to post new activity chat messages
  Scenario: Another user cannot cancel the activity
    When participant B attempts to close A's plan
    Then authorization rejects the operation
  Scenario: Message throttle
    Given B sent 12 messages in 60 seconds
    When B attempts a 13th message
    Then the backend rejects it
  Scenario: Expired activity chat
    Given activity started more than 24 hours ago
    When either party tries to send a new message
    Then the insert is rejected
  Scenario: RWD
    When /qa tests /lab at 320,375,390,768,1024,1440 CSS pixels
    Then it reports horizontal overflow without claiming device QA
