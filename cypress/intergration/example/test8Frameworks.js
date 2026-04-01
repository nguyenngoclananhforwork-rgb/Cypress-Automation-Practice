
import commandsT8 from "../../support/commandsT8";

describe("End to end testing this frameworks test suit", () => {
    
  let testData;

  before(() => {
    cy.fixture("example").then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    cy.visit(Cypress.env('url'))
    commandsT8.functionLogin(
      testData.username,
      testData.password,
      "Admin",
      "Teacher",
    );
  });

  it("Verify user order successfully", () => {
    commandsT8.addItemsIntoCart2("Samsung Note 8");
    commandsT8.checkingItemsInCart2("Samsung Note 8");
    commandsT8.functionOrder("In");
  });

  it("Verify itemin cart was not exceed 100000", () => {
    commandsT8.addItemsIntoCart2("iphone X");
    commandsT8.checkingItemsInCart2("iphone X");
    commandsT8.checkItemsIncartNotExceedAmountOfMoney(90000);
  });

  it("Verify total price in cart do not exceed money", () => {
    commandsT8.addItemsIntoCart2("iphone X");
    commandsT8.addItemsIntoCart2("Samsung Note 8");
    commandsT8.addItemsIntoCart2("Blackberry");
    cy.get(commandsT8.checkOutButton).click();
    commandsT8.checkingTotalPriceNotExceed(200000);
  });

  it("Verify sum price not exceed amount of money", () => {
    commandsT8.addItemsIntoCart2("iphone X");
    commandsT8.addItemsIntoCart2("Samsung Note 8");
    commandsT8.addItemsIntoCart2("Blackberry");
    cy.get(commandsT8.checkOutButton).click();
    commandsT8.checkingSumItems(300000);
  });
});
