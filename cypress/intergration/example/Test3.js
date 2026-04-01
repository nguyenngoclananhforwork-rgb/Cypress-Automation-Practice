import commandT3 from "../../support/commandT3";



describe("My first test suite", () => {
  beforeEach(() => {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
  });

  it("myTestCase", ()=>{
    commandT3.dropdownSelection('Option1')
    commandT3.checkBoxSelection('option1')
    commandT3.radioButtonSeclect('radio1')
    commandT3.suggestionClassSelect('Vietnam')
    commandT3.hideTextBox()
    commandT3.visibleTextBox('toli ayyyyy')
  
  })
  
  
});
//
