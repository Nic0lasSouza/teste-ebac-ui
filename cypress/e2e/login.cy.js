/// <reference types="cypress" />
context('Funcionalidade de Login', () => {
    it('Deve fazer login com sucesso', () => {
        cy.visit('https://lojaebac.ebaconline.art.br/minha-conta/')
        cy.get('#username').type('aluno_ebac@teste.com')
        cy.get('#password').type('teste@teste.com')
        cy.get('.woocommerce-form > .button').click()
        cy.get('.page-title').should('contain', 'Minha conta')
        cy.get('.woocommerce-MyAccount-content > :nth-child(2)').should('contain', 'Olá, aluno_ebac (não é aluno_ebac? Sair)')
    })
    it('Deve exibir uma mensagem de erro ao inserir usuário inválido', () => {
        cy.visit('https://lojaebac.ebaconline.art.br/minha-conta/')
        cy.get('#username').type('usuario_invalido@teste.com')
        cy.get('#password').type('senha_invalida')
        cy.get('.woocommerce-form > .button').click()
        cy.get('.woocommerce-error').should('contain', 'Erro: Nome de usuário inválido.')
    })
})