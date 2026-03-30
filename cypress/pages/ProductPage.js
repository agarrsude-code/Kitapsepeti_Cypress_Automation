class ProductPage {
    // Arama sonuçlarındaki ilk kitaba tıkla
    clickFirstProduct() {
        cy.get('.fl.col-12.catalog-wrapper', { timeout: 10000 }).first().click();
    }

    // Ürün sayfasında kitabın adının göründüğünü doğrula (AC1)
    verifyProductTitle() {
        cy.get('#product-name').should('be.visible');
    }

    // Ürün sayfasında fiyatın göründüğünü doğrula (AC2)
    verifyProductPrice() {
        cy.get('.product-price').should('not.be.empty');
    }
}

export default new ProductPage();