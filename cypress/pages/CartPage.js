class CartPage {
  openCart() {
    cy.get(".minicart-wrapper").click();
  }

  getCartProductNames() {
    return cy.get(".product-item-name");
  }

  updateQuantity(qty) {
    cy.get(".input-text.qty").clear().type(qty);
    cy.get("button[title='Update']").click();
  }

  getQuantityInput() {
    return cy.get(".input-text.qty");
  }

  removeProduct() {
    cy.get(".action.delete").click();
  }

  getEmptyCartMessage() {
    return cy.contains("You have no items in your shopping cart");
  }
}

export default new CartPage();