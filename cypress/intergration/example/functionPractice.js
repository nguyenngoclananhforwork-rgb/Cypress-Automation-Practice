
describe ('functionPractice', ()=>{

    beforeEach(() => {
    cy.visit("https://testautomationpractice.blogspot.com/");
  });

  it('myTestCase', ()=>{
    inputName('fgbdfkjgdfjgnfdjgn')
    inputEmail('abc@gamil.com')
    inputPhone(84975847599444)
    inputAddress('123/ahdhf/ahdhfjf/dhfhf')
    choosingGender('male')
    choosingDays('sunday')
    choosingCountry('Canada')
    cy.get('[id="colors"]').select('Red')
    cy.get('[id="animals"]').select('Cat')
  })

  function inputName (name){
    cy.get(`[id="name"]`).type(name)
  }

  function inputEmail (email){
    cy.get(`[id="email"]`).type(email)
  }

  function inputPhone(phoneNumber){
    cy.get(`[id="phone"]`).type(phoneNumber)
  }

  function inputAddress(adress){
    cy.get(`[id="textarea"]`).type(adress)
  }

  function choosingGender(gender){
    cy.get(`[class="form-group"] [value="${gender.toLowerCase()}"]`).click();
  }

  function choosingDays(day){
    cy.get(`[class="form-group"] [value="${day.toLowerCase()}"]`).check();
  }

  function choosingCountry(country){
    cy.get('[id="country"]').select(country);
  }



})