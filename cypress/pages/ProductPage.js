class ProductPage {
  searchProduct(name) {
    cy.get("#search").type(name);
    cy.get("button[title='Search']").click();
  }

  selectFirstProduct() {
    cy.get(".product-item-name a").first().click();
  }

  selectSize() {
    // Select first available size
    cy.get(".swatch-attribute.size .swatch-option")
      .first()
      .should("be.visible")
      .click();
  }

  selectColor() {
    // Select first available color
    cy.get(".swatch-attribute.color .swatch-option")
      .first()
      .should("be.visible")
      .click();
  }

  addToCart() {
    // optionally select size/color if exists
    cy.get("button#product-addtocart-button").click();
      cy.contains("You added", { timeout: 10000 })
    .should("be.visible");
  }
}

export default new ProductPage();