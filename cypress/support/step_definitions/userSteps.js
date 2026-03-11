import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { And } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage";
import RegisterPage from "../../pages/RegisterPage";

let generatedEmail;

Given("user navigates to homepage", () => {
  HomePage.visit();
});


When("user clicks Create an Account", () => {

 HomePage.openCreateAccount();

});
When(
  "user registers with {string} {string} {string}",
  (firstName, lastName, password) => {

    const generatedEmail = `user${Date.now()}@mail.com`; // unique email

    // Save dynamic email for later login
    Cypress.env("dynamicEmail", generatedEmail);

    RegisterPage.enterFirstName(firstName);
    RegisterPage.enterLastName(lastName);
    RegisterPage.enterEmail(generatedEmail);
    RegisterPage.enterPassword(password);
    RegisterPage.enterConfirmPassword(password);
    RegisterPage.submitRegistration();

  }
);
When("user clicks on Sign In button", () => {
  // Click the "Sign In" link on homepage
  HomePage.clickSignInButton();
});


When("user submits registration form", () => {
  RegisterPage.submitRegistration();
});

Then("registration should be successful", () => {
  RegisterPage.verifyRegistrationSuccess();
});