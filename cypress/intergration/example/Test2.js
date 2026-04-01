import commandT2 from "../../support/commandT2";

describe("My first test suite", () => {
  beforeEach(() => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
  });

  // it("My first test case", () => {
  //   cy.get('[class="search-keyword"]').type("ca");
  //   cy.wait(2000);
  //   const productList = ["Cauliflower - 1 Kg", "Carrot - 1 Kg", "Capsicum"];
  //   let count = 0;
  //   for (let i = 0; i < productList.length; i++) {
  //     addToCart(productList[i]);
  //     count++;
  //   }
  //   cy.get('[alt="Cart"]').click();
  //   for (let i = 0; i < productList.length; i++) {
  //     cy.get('[class="cart-item"]')
  //       .contains(productList[i])
  //       .should("be.visible");
  //   }

  //   cy.get('[class="cart-preview active"] [type="button"]').click();

  //   for (let i = 0; i < productList.length; i++) {
  //     cy.get('[class="products"]')
  //       .contains(productList[i])
  //       .should("be.visible");
  //   }

  //   cy.get("button").contains("Place Order").click();
  //   cy.get("select").select("Angola");
  //   cy.get('[class="chkAgree"]').check();
  //   cy.get("button").contains("Proceed").click();
  // });

  // function addToCart(productName) {
  //   // cy.get('[class="product"]').each(($el, index, $list) => {
  //   //   cy.log(`${index} - ${$el.find('[class="product-name"]').text()}`);
  //   //   const namevegetable = $el.find('[class="product-name"]').text();
  //   //   if (namevegetable.includes(productName)) {
  //   //     cy.wrap($el).find("button").click();
  //   //   }
  //   // });
  //   cy.get('[class="product"]').contains(productName).find("button").click();
  // }




  it("Verify selected day time displaying as expcted on UI",()=>{
    commandT2.navigateToTopdealpage()
    commandT2.chossingDayTime(2028,'June',20)
  


  })
});
//
