import commandT5 from "../../support/commandT5";

describe("My test suite", () => {
  beforeEach(() => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
  });

  // it("My test case", () => {
  //   commandT5.productIdentify('Python')
  // });


  //mouse hover

  it("My second testcase",()=>{
    commandT5.hoverButton()
  })
});
