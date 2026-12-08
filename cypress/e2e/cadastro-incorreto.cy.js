describe('Página de cadastro', () => {
  it('Deve preencher o formulário incorretamente', () => {
    cy.visit('https://adopet-tau.vercel.app/');
    cy.contains('a', 'Cadastrar').click();
    cy.contains('button', 'Cadastrar').click();
    cy.contains('É necessário informar um endereço de email').should('be.visible');
    cy.contains('Crie uma senha').should('be.visible');
    cy.contains('Repita a senha criada acima').should('be.visible');
  })
})