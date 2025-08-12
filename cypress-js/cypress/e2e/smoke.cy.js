// cypress/e2e/smoke.cy.js
describe('smoke: home → shop → add → cart', () => {
  it('toont (sub)totaal in cart', () => {
    cy.visit('/');
    cy.contains(/shop|winkel|catalog/i).first().click();
    cy.contains(/add to cart|in winkelmand|in winkelwagen|voeg toe/i).first().click();
    cy.contains(/cart|winkelmand|winkelwagen/i).click();
    cy.contains(/subtotal|subtotaal|totaal/i).should('be.visible');
  });
});