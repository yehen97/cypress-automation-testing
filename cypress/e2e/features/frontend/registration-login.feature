Feature: User Registration & Login

  Scenario Outline: Register a new user and login
    Given user navigates to homepage
    When user clicks Create an Account
    When user registers with "<firstName>" "<lastName>" "<password>"
    Then registration should be successful
    
    Examples:
      | firstName | lastName | password      | email    |
      | Test      | User     | Password@123  | dynamic |