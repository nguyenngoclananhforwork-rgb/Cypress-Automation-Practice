

export default {
  userNameField: '[id="username"]',
  passwordField: '[id="password"]',
  userTypeCheckOption: '[id="usertype"]',
  roleDropdownOption: '[data-style="btn-info"]',
  termCheckBox: '[id="terms"]',
  signInButton: '[id="signInBtn"]',
  itemName: '[class="card-title"]',
  addTocartButton: '[class="btn btn-info"]',
  checkOutButton: '[class="nav-link btn btn-primary"]',
  checkoutButtonInCart: '[class="btn btn-success"]',
  countryTypingField: '[id="country"]',
  countrySuggesstion: '[class="suggestions"]',
  purchaseButton: '[class="btn btn-success btn-lg"]',
  successfullyAlert: '[class="alert alert-success alert-dismissible"]',
  termCheckBoxBeforeOrder: 'label[for="checkbox2"]',
  priceProductInCart: '[class="col-sm-1 col-md-1 text-center"]',
  countinueShoppingButton: '[class="btn btn-default"]',
  totalPrice: '[class="text-right"]',
  //Login
  functionLogin(username, password, usertype, role) {
    this.usernamePasswordInput(username, password);
    this.userTypeSelectOption(usertype);
    this.roleDropdownSelect(role);
    cy.get(this.termCheckBox).check();
    cy.get(this.signInButton).click();
  },

  userTypeSelectOption(option) {
    cy.get(
      `${this.userTypeCheckOption}[value="${option.toLowerCase()}"]`,
    ).check();
  },

  roleDropdownSelect(option) {
    cy.get(this.roleDropdownOption).select(option);
  },

  usernamePasswordInput(username, password) {
    cy.get(this.userNameField).type(username);
    cy.get(this.passwordField).type(password);
  },

  //Add items into cart
  //C1
  addItemsIntoCart(name) {
    cy.get(this.itemName)
      .contains(name)
      .then((el) => {
        cy.wrap(el)
          .parent()
          .parent()
          .siblings('[class="card-footer"]')
          .find(this.addTocartButton)
          .click();
      });
  },
  //C2
  addItemsIntoCart2(product) {
    cy.get("app-card")
      .filter(`:contains("${product}")`)
      .then(($el) => {
        cy.wrap($el).should("have.length", 1);
        cy.wrap($el).contains("button", "Add").click();
      });
    cy.log(product);
  },

  //Checking Items in cart

  //C1
  checkingItemsInCart(items) {
    cy.get(this.checkOutButton).click();
    cy.get('[class="col-sm-8 col-md-6"]').should("have.length", items);
  },
  //C2
  checkingItemsInCart2(items) {
    cy.get(this.checkOutButton).click();
    cy.get('[class="media-heading"]')
      .filter(`:contains("${items}")`)
      .then(($el) => {
        cy.wrap($el).should("be.visible");
      });
    cy.log(items);
  },

  checkingItemChoosenIsItemInCart() {
    expect(this.addItemsIntoCart2).to.equal(this.checkingItemsInCart2);
  },

  checkItemsIncartNotExceedAmountOfMoney(money) {
    cy.get(this.priceProductInCart)
      .eq(0)
      .invoke("text")
      .then(($el) => {
        // text đang là "₹. 85000"
        // replace sẽ xóa "₹", ".", và " "
        const cleanedValue = $el.replace(/[ .]|₹/g, "");
        // Chuyển chuỗi "85000" thành số (Number)
        // if price > money, nhấn nút remove sản phẩm => quay lại mua sắm
        // if price < money, tiếp tục checkout và complete order
        const price = Number(cleanedValue);
        if (price < money) {
          cy.get(this.checkoutButtonInCart).click();
        } else {
          cy.get(this.countinueShoppingButton).click();
        }
      });
  },

  checkingTotalPriceNotExceed(money) {
    cy.get(this.totalPrice)
      .invoke("text")
      .then(($el) => {
        const cleanValue = $el.replace(/[ .]|₹/g, "");
        const totalPrice = Number(cleanValue);
        if (totalPrice < money) {
          cy.get(this.checkoutButtonInCart).click();
        } else {
          cy.get(this.countinueShoppingButton).click();
        }
      });
  },

  checkingSumItems(money) {
    let sum = 0;
    cy.get("tr td:nth-child(4) strong")
      .each(($el) => {
        const amount = Number($el.text().split(" ")[1].trim());
        sum = sum + amount;
      }).then(() => {
        expect(sum).to.be.lessThan(money);
      })

    
    
      
  },

  //Country
  functionOrder(country) {
    cy.get(this.checkoutButtonInCart).click();
    this.typinngCountry(country);
    cy.wait(4000)
    //cy.get(this.termCheckBoxBeforeOrder).click();
    this.successfullyOrder();
  },

  typinngCountry(country) {
    cy.get(this.countryTypingField).type(country);
    Cypress.config('defaultCommandTimeout', 10000)
    cy.get(this.countrySuggesstion).contains(country).click();
  },

  successfullyOrder() {
    cy.get(this.purchaseButton).click();
    cy.get(this.successfullyAlert).should("be.visible");
  },
};
