import "cypress-iframe";
export default {
  allert: '[id="alertbtn"]',
  confirm: '[id="confirmbtn"]',
  openTab: '[id="opentab"]',
  headers: '[class="navbar-nav ml-auto"]',
  frameId: '[id="courses-iframe"]',

  //popup with window
  allertActive() {
    cy.get(this.allert).click();
    cy.on("window:alert", (str) => {
      expect(str).to.equal(
        "Hello , share this practice page and share your knowledge"
      );
    });
  },
  confirmActive() {
    cy.get(this.confirm).click();
    cy.on("window:confirm", (str) => {
      expect(str).to.equal("Hello , Are you sure you want to confirm?");
    });
  },

  //child page of parent page by using invoke remove
  openTabActive() {
    cy.get(this.openTab).invoke("removeAttr", "target").click();
  },

  //child page of parent page by usinng visit
  openTabActive2() {
    cy.get(this.openTab).then((e1) => {
      const url = e1.prop("href");
      //cy.get(this.openTab).click()
      cy.visit(url);
      cy.origin(url, () => {
        cy.get('[class="navbar-nav ml-auto"]').contains("About us").click();
      });
    });
  },


  iframeChecking(){
    cy.frameLoaded(this.frameId)
    cy.iframe(this.frameId).contains("Mentorship").eq(0).click()
  }
};
