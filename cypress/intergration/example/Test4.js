import commandT4 from "../../support/commandT4";

describe("My test suite", () => {
  beforeEach(() => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
  });

  // it("My test case", () => {
  //   commandT4.allertActive();
  //   commandT4.confirmActive();
  //   commandT4.openTabActive();
  //   cy.origin("https://www.qaclickacademy.com/", () => {
  //     cy.wait(5000);
  //     cy.get('[id="navbarSupportedContent"]').contains("About us").click();
  //     cy.get('[class="section-title mt-50"]').should(
  //       "contain",
  //       "Welcome to QAClick Academy "
  //     );
  //   });
  // });

  // it("My Test case", () => {
  //   commandT4.openTabActive2();
  // });


it('Frames test', ()=>{
  commandT4.iframeChecking()
})


});
