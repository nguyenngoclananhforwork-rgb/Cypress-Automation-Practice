describe("Josys login practice 1", () => {

  beforeEach(() => {
    cy.clearCookies();
    cy.visit("https://api.josys-qaeds.me/users/sign_in?redirect_path=%2Fadmin");
  });

  it("Login with invalid email", () => {

    cy.get('[id="user_email"]').type("tri.nm+kaonavi@josys.com");
    cy.get('[id="user_password"]').type("Password1");
    cy.get('[id="sign-in-button"]').click();
    cy.get('[data-cy="error-alert-message"]').should('be.visible').and('contain.text','Email address was not found. If you have set up Two-Factor Authentication, please check if email address, password or verification code is correct.')
  });

  it("Login with invalid password", () => {
    cy.get('[id="user_email"]').type("tri.nm+kaonavi_qaeds@josys.com");
    cy.get('[id="user_password"]').type("Password");
    cy.get('[id="sign-in-button"]').click();
    cy.get('[data-cy="error-alert-message"]').should('be.visible').and('contain.text', 'Your password is incorrect.')
  })
  
 it("Login with emty email and password", () =>{
    cy.get('[id="sign-in-button"]').click();
    cy.get('[data-cy="error-alert-message"]').should('be.visible').and('contain.text','Email address was not found. If you have set up Two-Factor Authentication, please check if email address, password or verification code is correct.')
 })

 
});
