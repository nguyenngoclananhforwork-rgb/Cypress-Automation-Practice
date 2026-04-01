import "cypress-real-events"
export default {
  productTable: '[id="product"]',
  mouseHower: '[id="mousehover"]',

  productIdentify(a) {
    cy.get(this.productTable).each(($el, index, $list) => {
      const text = $el.text();
      if (text.includes(a)) {
        cy.get(this.productTable)
          .eq(index)
          .next()
          .then(function (price) {
            const priceOfText = price.text();
            expected(price).to.equal(25);
          });
      }
    });
  },

  hoverButton() {
    cy.get(this.mouseHower).realHover()
    cy.contains('Top').click();
    cy.url().should('include', '#top')
  },
};
