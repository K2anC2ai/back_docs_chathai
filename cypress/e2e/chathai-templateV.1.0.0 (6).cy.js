describe('Visit Simple Web PageE-commerce DDT', () => {
  beforeEach(() => {
    cy.fixture('ecommerce_ddt.json').as('rows');
  });
  it('Fill form for each row', function () {
    cy.get('@rows').then((rows) => {
      rows.forEach((row) => {
    cy.visit('http://localhost:3000/ecommerce');
    cy.get('input[placeholder="Email"]').clear().type(row.email);
    cy.get('input[placeholder="Phone"]').clear().type(row.phone);
    cy.get('select[data-testid="countrySelect"]').select('ไทย');
    cy.get('input[placeholder="คูปอง"]').clear().type(row.coupon);
    cy.contains('button', 'ใช้คูปอง').click();

      });
    });
  });
});
describe('asdasd', () => {
  beforeEach(() => {
    cy.fixture('ecommerce_ddt.json').as('rows');
  });
  it('dsadasd', function () {
    cy.get('@rows').then((rows) => {
      rows.forEach((row) => {
    cy.visit('http://localhost:3000/ecommerce');
    cy.get('input[placeholder="Email"]').clear().type(row.email);
    cy.get('input[placeholder="Phone"]').clear().type(row.phone);
    cy.get('select[data-testid="countrySelect"]').select('ไทย');
    cy.get('input[placeholder="คูปอง"]').clear().type(row.coupon);
    cy.contains('button', 'ใช้คูปอง').click();

      });
    });
  });
});
