/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

describe('Funcionalidade de Pré-Cadastro', () => {

    beforeEach(() => {
        cy.visit('https://lojaebac.ebaconline.art.br/minha-conta/')
    })
    it('Deve completar o pré-cadastro com sucesso', () => {
        let nomeFaker = faker.person.firstName()
        let sobrenomeFaker = faker.person.lastName()
        let emailFaker = faker.internet.email(nomefaker)
        
        cy.get('[name="email"]').type(emailFaker)
        cy.get('.register > :nth-child(2) > [name="password"]').type('@senha_segura123')
        cy.get('.woocommerce-privacy-policy-text > p').should('contain', 'Seus dados pessoais serão usados para apoiar sua experiência em todo este site, para gerenciar o acesso à sua conta e para outros fins descritos em nossa política de privacidade.')
        cy.get('[name="register"]').click()

        cy.get('.woocommerce-MyAccount-navigation-link--edit-account > a').click()
        cy.get('[name="account_first_name"]').type(nomeFaker) 
        cy.get('[name="account_last_name"]').type(sobrenomeFaker)
        cy.get('[name="save_account_details"]').click()
        cy.get('.woocommerce-message').should('contain', 'Detalhes da conta modificados com sucesso.')
    })
    
})