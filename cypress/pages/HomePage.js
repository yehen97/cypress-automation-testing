class HomePage {

  visit() {
    cy.visit("https://magento2-demo.magebit.com/");
  }

  openCreateAccount() {
  
  cy.contains("a", "Create an Account")
    .should("be.visible")
    .click();
  
}
 clickSignInButton() {
    // Locate the "Sign In" link
    cy.contains("a", "Sign In")
      .should("be.visible")
      .click();
  }
}

export default new HomePage();