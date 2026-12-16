Feature: Bill Pay

Background:
  Given I am on the login page
  When I enter valid credentials
  And I click the login button
  Then I should be redirected to the dashboard

@billpay
Scenario: Open the Bill Pay form
  When I select Bill Pay from Account Services
  Then the Bill Pay form and its controls are displayed

@billpay @metodio
Scenario: Submit a successful bill payment
  Given I am on the Bill Pay page
  And I have entered valid payment details
  When I submit the payment
  Then I see a successful payment confirmation
  And no validation errors are visible

@billpay
Scenario: Reject an empty bill payment form
  Given I am on the Bill Pay page
  When I submit the payment without entering any details
  Then all required-field validation messages are displayed
  And the Bill Pay form remains available

@billpay
Scenario Outline: Validate each required field separately
  Given I am on the Bill Pay page
  And I have entered valid payment details
  When I leave the "<field>" field empty and submit the payment
  Then the required validation message for "<field>" is displayed
  And the other payment details remain unchanged except for "<field>"

  Examples:
    | field            |
    | Payee Name       |
    | Address          |
    | City             |
    | State            |
    | Zip Code         |
    | Phone #          |
    | Account #        |
    | Verify Account # |
    | Amount           |

@billpay
Scenario: Reject mismatched account numbers
  Given I am on the Bill Pay page
  And I have entered valid payment details
  When I enter different account numbers and submit the payment
  Then the account mismatch validation message is displayed
  And both account numbers remain available to correct

@billpay
Scenario Outline: Reject an invalid amount format
  Given I am on the Bill Pay page
  And I have entered valid payment details with an invalid amount "<amount>"
  When I submit the payment
  Then the invalid amount validation message is displayed
  And the Bill Pay form remains available

  Examples:
    | amount |
    | abc    |
    | $10.00 |

@billpay
Scenario: Correct invalid payment details and resubmit
  Given I am on the Bill Pay page
  And I have entered valid payment details with an invalid amount "abc"
  When I submit the payment
  Then the invalid amount validation message is displayed
  When I correct the amount to a valid value and resubmit
  Then I see a successful payment confirmation
  And no validation errors are visible
