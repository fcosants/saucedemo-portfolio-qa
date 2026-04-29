describe('Página de login', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  })
  it('Login com usuário válido', () => {
    
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');
  });

  it('Login com senha inválida', () => {
    
    cy.get('[data-test="username"]').type('standar_user');
    cy.get('[data-test="password"]').type('senhaErrada');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .contains('Epic sadface: Username and password do not match any user in this service');

  });

  it('Login com campos vazios', () => {
   
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .contains('Epic sadface: Username is required');
  });

  it('Login com usuário bloqueado', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .contains('Epic sadface: Sorry, this user has been locked out.');
  })
});