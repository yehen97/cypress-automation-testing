// cypress/pages/LoginPage.js
class LoginPage {

  // Enter email
  enterEmail(email) {
    cy.get("input[name='login[username]']")
      .should("be.visible")
      .type(email);
  }

  // Enter password
  enterPassword(password) {
    cy.get("input[name='login[password]']")
      .should("be.visible")
      .type(password);
  }

  // Click the Sign In / Submit button
  clickSignIn() {
    cy.get("button[name='send']")
      .should("be.visible")
      .click();
  }

  // Full login method
  login(email, password) {
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickSignIn();
  }
}

export default new LoginPage();