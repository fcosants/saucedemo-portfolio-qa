describe('Login com usuário válido', () => {
  it('Deve realizar login com sucesso', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');
  });

  it.only('Não deve ser possível realizar login com senha inválida', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standar_user');
    cy.get('[data-test="password"]').type('senhaErrada');
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Epic sadface: Username and password do not match any user in this service')
      //.should('be.visible')
      //.and('contain', 'Epic sadface: Username and password do not match any user in this service')
  });
});