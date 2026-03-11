// Custom commands (optional)
Cypress.Commands.add("loginAs", (email, password) => {
  cy.get("a[href*='customer/account/login']").click();
  cy.get("#email").type(email);
  cy.get("#pass").type(password);
  cy.get("#send2").click();
});