/// <reference types="cypress" />

// Welcome to Cypress!
//
// This spec file contains a variety of sample tests
// for a todo list app that are designed to demonstrate
// the power of writing tests in Cypress.
//
// To learn more about how Cypress works and
// what makes it such an awesome testing tool,
// please read our getting started guide:
// https://on.cypress.io/introduction-to-cypress

describe("Josys automation practice 1", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.visit("https://api.josys-qaeds.me/users/sign_in?redirect_path=%2Fadmin");
    cy.get('[id="user_email"]').type("tri.nm+kaonavi_qaeds@josys.com");
    cy.get('[id="user_password"]').type("Password1");
    cy.get('[id="sign-in-button"]').click();
  });

  it("Login to Josys with correct email and password", () => {
    cy.origin("https://app.josys-qaeds.me", () => {
      cy.get('[data-cy="app-bar-org-name"]')
        .should("be.visible")
        .and("contain.text", "TriKaonavi");
    });
  });

  it("User Profile visible in User Profile page", () => {
    cy.origin("https://app.josys-qaeds.me", () => {
      cy.get('[data-cy="employees"]').click();
      cy.get('[data-cy="staff-member-title"]')
        .should("be.visible")
        .and("contain.text", "User Profiles");
    });
  });

  it("Create device and verify", () => {
    cy.origin("https://app.josys-qaeds.me", () => {
      createDevice()
      const tinhTong = sum(1 + 1)
    });
  });

  function createDevice() {
      cy.get('[data-cy="assets"]').click();
      cy.wait(3000);
      cy.get('[data-cy="assets-page-title"]').should('be.visible').and('contain.text','Devices')
      cy.get('[data-cy="registration"]').click();
      cy.get('[data-cy="add-asset"]').click();
      var assetNumber = Math.floor(Math.random()*10000)
      cy.get('[id="asset-number-input"]').type(assetNumber);
      cy.get('[data-cy="submit"]').click();
      cy.wait(5000);
      cy.reload();
      cy.get('[data-cy="search-input"]').type(assetNumber).type('{enter}');
      cy.wait(4000);
      cy.get(`[aria-label="${assetNumber}"]`).should('be.visible')
  }

  function sum(a, b) {
    return a + b
  }
});

