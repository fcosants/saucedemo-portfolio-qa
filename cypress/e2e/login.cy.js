/// <reference types="cypress" />

describe('Página de login', () => {
  var userName =      '[data-test="username"]'
  var password =      '[data-test="password"]'
  var loginButton =   '[data-test="login-button"]'
  var errorMessage =  '[data-test="error"]'
  var iconeMenu =     '.bm-burger-button'
  var Logout =        '[data-test="logout-sidebar-link"]'

  beforeEach(() => {
    cy.visit('/');
  })
  it('Login com usuário válido', () => {
    cy.get(userName).type('standard_user');
    cy.get(password).type('secret_sauce');
    cy.get(loginButton).click();
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');
  });

  it.only('Login com senha inválida', () => {
    cy.get(userName).type('standar_user');
    cy.get(password).type('senhaErrada');
    cy.get(loginButton).click();
    cy.get(errorMessage)
      .should('be.visible')
      .contains('Epic sadface: Username and password do not match any user in this service');

  });

  it('Login com campos vazios', () => {
    cy.get(loginButton).click();
    cy.get(errorMessage)
      .should('be.visible')
      .contains('Epic sadface: Username is required');
  });

  it('Login com usuário bloqueado', () => {
    cy.get(userName).type('locked_out_user');
    cy.get(password).type('secret_sauce');
    cy.get(loginButton).click();
    cy.get(errorMessage)
      .should('be.visible')
      .contains('Epic sadface: Sorry, this user has been locked out.');
  });

  it.only('Realizar logout', () => {
    cy.get(userName).type('standard_user');
    cy.get(password).type('secret_sauce');
    cy.get(loginButton).click();
    cy.get(iconeMenu).click()
    cy.get(Logout).click()
    cy.contains('Swag Labs').should('be.visible')
    cy.url().should('include', 'https://www.saucedemo.com/');
  });

});