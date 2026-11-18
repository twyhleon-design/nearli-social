# language: zh-TW
@nearli @v2_7 @database @closed_qa
Feature: 已同意活動的聊天期限與可見性
  為了讓雙方有時間完成真實活動
  作為已通過審核的活動參與者
  我希望活動開始後 24 小時內仍能聊天，同時保護他人隱私

  Background:
    Given Nearli 的公開 Beta 安全開關保持關閉
    And A、B、C 是已授權且已核准的 QA 測試帳號
    And A 是活動主辦方，B 是 accepted 的參與者，C 是未接受邀約的用戶
    And 所有測試資料都建立在會 ROLLBACK 的交易中

  @db_passed @security
  Scenario: 活動開始 3 小時後，已接受者仍可查詢活動
    Given A 的 approved 活動開始於 3 小時前
    And B 的參與邀約狀態為 accepted
    When B 從 nearli_plans 查詢活動
    Then 恰好返回 1 筆
  @db_passed
  Scenario: 活動開始 3 小時後，已接受者仍可查詢邀約
    Given B 的參與邀約狀態為 accepted
    When B 從 nearli_interests 查詢邀約
    Then 恰好返回 1 筆
  @db_passed
  Scenario: 活動開始 3 小時後，已接受者能發送聊天訊息
    Given A 的 approved 活動開始於 3 小時前
    And B 的邀約狀態為 accepted
    When B 發送訊息給 A
    Then 可讀取的訊息筆數增加 1
  @db_passed
  Scenario: 活動超過 24 小時後不再顯示給參與者
    Given A 的活動開始於 25 小時前
    When B 查詢該活動
    Then 返回 0 筆
  @db_passed
  Scenario: 活動超過 24 小時後不能發送新訊息
    Given A 的活動開始於 25 小時前
    When B 發送訊息
    Then 資料庫拒絕 INSERT
  @db_passed @security
  Scenario: 未接受邀約的用戶不能看到已開始的活動
    Given C 尚未被 A 接受參與
    And 活動開始於 3 小時前
    When C 查詢活動
    Then 返回 0 筆
  @db_passed @security
  Scenario: 未接受邀約的用戶不可讀取私人聊天
    Given C 尚未被 A 接受參與
    When C 查詢 A 與 B 的訊息
    Then 返回 0 筆
  @db_passed @security
  Scenario: 封鎖後不能再看到對方的活動
    Given A 已封鎖 B
    When B 查詢 A 的活動
    Then 返回 0 筆
  @db_passed @security
  Scenario: 封鎖後不能讀取訊息
    Given A 已封鎖 B
    When B 查詢 A 與 B 的訊息
    Then 返回 0 筆
  @db_passed
  Scenario: 未來的已核准活動仍能被正常搜尋
    Given 活動尚未開始並且 status 為 approved
    When B 查詢活動
    Then 恰好返回 1 筆

  @pending @device
  Scenario: iPhone Safari 雙帳號真實操作
    Given 兩個獨立登入的真實 QA 帳號
    When 完成活動建立、接受、發訊與封鎖
    Then 介面及資料庫狀態一致
  @pending @operations
  Scenario: 內容審核 SLA
    Given 一則惡意活動與一則檢舉
    When 管理員收到待審清單
    Then 確保能在定義的時效內審查及處理
