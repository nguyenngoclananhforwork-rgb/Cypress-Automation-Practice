

describe("My test suite",()=>{
    beforeEach(()=>{
        cy.visit("https://demo.nopcommerce.com/")
    })

    function allheaders(header){
        cy.get(`[class="header-links"] [class="${header.toLowercase()}"]`).should('be.visible')
    }

    it('Verify headers are visible', ()=>{
        const headerlist = ['class="header-links"]']
        for(let i=0; i<headerlist.length;i++ ){

        }
        allheaders(ico-register)
    })

})