/// <reference types="cypress" />

describe('Funcionalidade pagina de Produtos', () => {
    beforeEach(() => {
        cy.visit('https://lojaebac.ebaconline.art.br/produtos/')
    })
    it('Deve selecionar um produto da lista',() => {
        cy.get('[class="product-block grid"]').contains('Ariel Roll Sleeve Sweatshirt').click()
        //cy.get('.product-block > .block-inner > .image > .product-image > .image-hover')
    })
    it.only('Deve adicionar um produto ao carrinho',() => {
        var quantidade = 3
        cy.get('[class="product-block grid"]').contains('Ariel Roll Sleeve Sweatshirt').click()
        cy.get('.button-variable-item-l > .variable-item-contents').click()
        cy.get('.button-variable-item-green > .variable-item-contents > .variable-item-span').click()
        cy.get('[name="quantity"]').clear().type(quantidade)
        cy.get('.single_add_to_cart_button').click()

        cy.get('.dropdown-toggle > .mini-cart-items').should('contain', quantidade)
        cy.get('.woocommerce-message').should('contain', `${quantidade} × “Ariel Roll Sleeve Sweatshirt” foram adicionados no seu carrinho.`)

    })
})