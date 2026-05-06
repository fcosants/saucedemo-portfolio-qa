/// <reference types="cypress" />

describe('Página de checkout', ()=> {
    var addCart =           '[data-test="add-to-cart-sauce-labs-backpack"]'
    var cartLink =          '[data-test="shopping-cart-link"]'
    var buttonCheckout =    '[data-test="checkout"]'
    var firtName =          '[data-test="firstName"]'
    var lastName =          '[data-test="lastName"]'
    var postalCode =        '[data-test="postalCode"]'
    var buttonContinue =    '[data-test="continue"]'
    var buttonFinish =      '[data-test="finish"]'
    var buttonCancel =      '[data-test="cancel"]'

    beforeEach(()=> {
        cy.login();
    });

    it.only('Realizar checkout com dados válidos', ()=> {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonCheckout).click();
        cy.get(firtName).type('Rafael');
        cy.get(lastName).type('Barbalho');
        cy.get(postalCode).type(60349-380);
        cy.get(buttonContinue).click();
        cy.contains('Checkout: Overview').should('be.visible');
        cy.contains('Sauce Labs Backpack').should('be.visible');

    });

    it('Realizar checkout com dados vazios', ()=> {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonCheckout).click();
        cy.get(buttonContinue).click();
        cy.contains('First Name is required').should('be.visible');

    });

    it('Finalizar compra com sucesso', ()=> {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonCheckout).click();
        cy.get(firtName).type('Rafael');
        cy.get(lastName).type('Barbalho');
        cy.get(postalCode).type(60349-380);
        cy.get(buttonContinue).click();
        cy.get(buttonFinish).click()
        cy.contains('Thank you for your order!').should('be.visible');

    });

    it('Cancelar minhas informações na página de checkout', ()=> {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonCheckout).click();
        cy.get(firtName).type('Rafael');
        cy.get(lastName).type('Barbalho');
        cy.get(postalCode).type(60349-380);
        cy.get(buttonCancel).click();
        cy.contains('Your Cart').should('be.visible');

    });

    it('Cancelar compra na página de finalização', ()=> {
        cy.get(addCart).click();
        cy.get(cartLink).click();
        cy.get(buttonCheckout).click();
        cy.get(firtName).type('Rafael');
        cy.get(lastName).type('Barbalho');
        cy.get(postalCode).type(60349-380);
        cy.get(buttonContinue).click();
        cy.get(buttonCancel).click()
        cy.contains('Products').should('be.visible');

    });
    
});