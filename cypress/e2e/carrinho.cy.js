/// <reference types="cypress" />

describe('Página de carrinho', ()=> {
    var addCart =               '[data-test="add-to-cart-sauce-labs-backpack"]'
    var badgeCart =             '[data-test="shopping-cart-badge"]'
    var removeBadgeCart =       '[data-test="remove-sauce-labs-backpack"]'
    var imageItemBackpack =     '[data-test="inventory-item-sauce-labs-backpack-img"]'
    var backProducts =          '[data-test="back-to-products"]'
    var cartLink =              '[data-test="shopping-cart-link"]'
    var buttonContinue =        '[data-test="continue-shopping"]'
    var title =                 '[data-test="title"]'

    beforeEach(()=> {
        cy.login();
    });

    it('Adicionar produto ao carrinho', () => {
        cy.get(addCart).click();
        cy.get(badgeCart).should('be.visible');
    });

    it('Remover produto do carrinho', () => {
        cy.get(addCart).click();
        cy.get(removeBadgeCart).click();
        cy.get(badgeCart).should('not.exist');
    });

    it('Validar persistência do carrinho', () =>{
        cy.get(addCart).click()
        cy.get(badgeCart).should('be.visible');
        cy.get(imageItemBackpack).click()
        cy.get(badgeCart).should('be.visible');
        cy.get(backProducts).click()
        cy.get(badgeCart).should('be.visible');
    });
    
    it.only('Retornar para a página de produtos', () => {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonContinue).click();
        cy.contains(title, 'Products').should('be.visible')
    });
});