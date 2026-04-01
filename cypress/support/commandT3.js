export default {
  dropdownOption: '[id="dropdown-class-example"]',
  checkBox: '[id="checkbox-example"]',
  suggestionClass: '[id="autocomplete"]',
  countryli: '[class="ui-menu-item"]',
  radioButton: '[id="radio-btn-example"]',
  hideE: '[id="hide-textbox"]',
  showE: '[id="show-textbox"]',
  textBox: '[id="displayed-text"]',
 

  dropdownSelection(option){
    cy.get(this.dropdownOption).select(option).should('be.visible')
  },

  checkBoxSelection(box){
    cy.get(`${this.checkBox} [value="${box}"]`).click().should('have.value', box)
  },

  suggestionClassSelect(country){
    //cy.get(this.suggestionClass).type(country).press(Cypress.Keyboard.Keys.DOWN).press(Cypress.Keyboard.Keys.ENTER)
    cy.get(this.suggestionClass).type(country)
    cy.get(this.countryli).contains(country).click()

  },

  radioButtonSeclect(button){
    cy.get(`${this.radioButton} [value="${button}"]`).click().should('have.value', button)
  },

  showTextbox(){
    cy.get(this.showE).click().should('be.visible')
    cy.get(this.textBox).should('be.visible')
  },

  hideTextBox(){
    cy.get(this.hideE).click().should('be.visible')
    cy.get(this.textBox).should('not.be.visible')

  },

  visibleTextBox(example){
    cy.get(this.textBox).then(($el) => {
      if($el.has.style="display: none;"){
        cy.get(this.showE).click()
        cy.get(this.textBox).type(example)
      }

    })
  }


  

  
}