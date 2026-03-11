import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage";
import ProductPage from "../../pages/ProductPage";
import CartPage from "../../pages/CartPage";
import LoginPage from "../../pages/LoginPage";

let userEmail = "";
let userPassword = "";

// Login again step
Given("user logs in again with {string} {string}", (email, password) => {
  
  // Use dynamic email generated from registration
  userEmail = email === "dynamic" ? Cypress.env("dynamicEmail") : email;
  userPassword = password;

  HomePage.visit();
  HomePage.clickSignInButton();
  LoginPage.login(email, userPassword);

});

// Search product
When("user searches for {string}", (product) => {
  ProductPage.searchProduct(product);
});

// Add product to cart
When("user adds the product to cart", () => {
  ProductPage.selectFirstProduct(); // opens product details
  ProductPage.selectSize();
  ProductPage.selectColor();
  ProductPage.addToCart();

  // wait for mini-cart to appear
  cy.get(".minicart-wrapper").should("be.visible");
});

// Verify product in cart
Then("product should appear in cart", () => {
  CartPage.openCart();
  CartPage.getCartProductNames().should("contain.text", "Jacket");
});

// Update product quantity
When("user updates product quantity to {string}", (qty) => {
  CartPage.updateQuantity(qty);
});

// Verify cart quantity
Then("cart quantity should be {string}", (qty) => {
  CartPage.getQuantityInput().should("have.value", qty);
});

// Remove product from cart
When("user removes the product from cart", () => {
  CartPage.removeProduct();
});

// Verify cart is empty
Then("cart should be empty", () => {
  CartPage.getEmptyCartMessage()
    .should("be.visible")
    .and("contain.text", "You have no items in your shopping cart");
});