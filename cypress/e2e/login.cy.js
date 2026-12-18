/// <reference types="cypress" />
context('Funcionalidade de Login', () => {
    it('Deve fazer login com sucesso', () => {
        cy.visit('https://lojaebac.ebaconline.art.br/minha-conta/')
        cy.get('#username').type('aluno_ebac@teste.com')
        cy.get('#password').type('teste@teste.com')
        cy.get('.woocommerce-form > .button').click()
        
    })
    ///it('Deve exibir uma mensagem de erro ao inserir usuário inválido', () => {})
})