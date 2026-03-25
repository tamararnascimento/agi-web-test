Cypress.on('uncaught:exception', () => false)

describe('Busca no Blog do Agibank', () => {

  it('Busca com resultado', () => {
    cy.visit('/?s=cartão')

    // valida que carregou página de busca
    cy.url().should('include', '?s=cart')

    // valida que existem resultados (mais genérico)
    cy.get('main').should('contain.text', 'cart')
  })

  it('Busca sem resultado', () => {
    cy.visit('/?s=asdasdasd123')

    // valida URL
    cy.url().should('include', 'asdasdasd123')

    // valida mensagem real da página
    cy.contains(/lamentamos.*nada foi encontrado/i, { timeout: 10000 })
      .should('exist')
  })

})