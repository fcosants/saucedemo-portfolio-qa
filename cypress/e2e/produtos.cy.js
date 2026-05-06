/// <reference types="cypress" />

describe('Página de produtos', ()=> {
    var listInventory =     '[data-test="inventory-list"]'
    var filter =            '[data-test="product-sort-container"]'
    var priceProduct =      '[data-test="inventory-item-price"]'
    var descriptionItem =   '[data-test="inventory-item-description"]'
    var backProducts =      '[data-test="back-to-products"]'
    
    beforeEach(()=> {
        cy.login();
    });

    it('Exibir lista de produtos', ()=> {
        cy.get(listInventory).should('be.visible');
    });

    it('Ordenar produtos por preço (low -> high)',() => {
        cy.get(filter).select('Price (low to high)');
        cy.contains(priceProduct, 7.99).should('be.visible');
    });

    it('Ordenar produtos por preço (high -> low)',() => {
        cy.get(filter).select('Price (high to low)');
        cy.contains(priceProduct, 49.99).should('be.visible');
    });

    it('Ordenar produtos por nomes de (A à Z) e (Z à A)',() => {
        cy.get(filter).select('Name (Z to A)');
        cy.contains(descriptionItem, 'Test.allTheThings() T-Shirt (Red)').should('be.visible');
        cy.get(filter).select('Name (A to Z)');
        cy.contains(descriptionItem, 'Sauce Labs Backpack').should('be.visible');
    });

    it('Visualizar detalhe do produto', ()=> {
        cy.contains('Sauce Labs Backpack').click();
        cy.contains('Sauce Labs Backpack').should('be.visible');
    });

    it.only('Voltar para a página de produto através da página do detalhamento do produto', () =>{
        cy.contains('Sauce Labs Backpack').click();
        cy.get(backProducts).click();
        cy.contains('Products').should('be.visible');
    });

});