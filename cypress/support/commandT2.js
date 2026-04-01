export default {
  topDealId: '[class="cart-header-navlink"]',
  dayPickerId: '[class="react-date-picker__inputGroup"]',
  yearNavigateId: '[class="react-calendar__navigation__label"]',
  yearId:
    '[class="react-calendar__tile react-calendar__decade-view__years__year"]',
  monthId:
    '[class="react-calendar__tile react-calendar__year-view__months__month"]',
  dayId: '[class="react-calendar__tile react-calendar__month-view__days__day"]',

  navigateToTopdealpage() {
    cy.get(this.topDealId).then((el) => {
      const url = el.prop("href");
      cy.visit(url);
    });
  },

  chossingDayTime(year, month, day) {
    cy.get(this.dayPickerId).click();
    cy.get(this.yearNavigateId).click();
    cy.get(this.yearNavigateId).click();
    cy.get(this.yearId).contains(year).click();
    const date = new Date(`${month}/${day}/${year}`);
    const monthNumber = date.getMonth() + 1;
    cy.log(monthNumber)
    cy.get(this.monthId).contains(month).click();
    cy.get(this.dayId).contains(day).click();
    this.logDaytime(monthNumber, day, year);
  },


  //Verify the inputting daytime displayed as expected//
  logDaytime(month, day, year) {
    const expectedList = [month, day, year];
    cy.log(expectedList)
  //$el: Ô input hiện tại đang xét.//index: Vị trí của ô đó (0 cho ô đầu tiên, 1 cho ô thứ hai, 2 cho ô thứ ba).
    cy.get(`${this.dayPickerId} > input:visible`).each(($el, index) => {
      cy.wrap($el)
        .invoke("val")
        .should("includes", expectedList[index]);

    });
  },
};
