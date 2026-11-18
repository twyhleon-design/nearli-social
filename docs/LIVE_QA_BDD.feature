Feature: Only authorized staff can enter live QA
  Scenario: Unauthenticated visitor visits /lab
    Given the browser has no nearliStaffSession
    When visiting /lab
    Then the workspace remains hidden
    And the user is directed to /staff
  Scenario: Non-moderator visits /lab
    Given the auth JWT belongs to a non-moderator
    When nearli_staff_status is false
    Then live controls remain hidden
  Scenario: Moderator tests verified workflow
    Given both profiles are approved
    And a 48-hour activity is approved
    When the second participant requests and the organizer accepts
    Then both participants can exchange messages
  Scenario: Blocked participant
    Given B blocks A
    When A attempts to send a new message
    Then RLS denies the insert
  Scenario: Real beta stays closed
    Given the public beta flags are unset
    When a nonmoderator visits /beta
    Then the public signup flow is disabled
