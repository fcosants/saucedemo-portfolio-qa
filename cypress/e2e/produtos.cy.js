describe('Página de produtos', ()=> {
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Exibir lista de produtos', ()=> {
        cy.get('[data-test="inventory-list"]').should('be.visible');
    });

    it('Ordenar produtos por preço (low -> high)',() => {
        cy.get('[data-test="product-sort-container"]').select('Price (low to high)');
        cy.contains('[data-test="inventory-item-price"]', 7.99).should('be.visible');
    });

    it('Ordenar produtos por preço (high -> low)',() => {
        cy.get('[data-test="product-sort-container"]').select('Price (high to low)');
        cy.contains('[data-test="inventory-item-price"]', 49.99).should('be.visible');
    });

    it.only('Visualizar detalhe do produto', ()=> {
        cy.contains('Sauce Labs Backpack').click()
        cy.contains('Sauce Labs Backpack').should('be.visible')
    });
});