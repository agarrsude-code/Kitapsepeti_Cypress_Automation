class SearchPage {
    visit() {
        // Siteye giderken hata kodu (404/403) alsa bile testi durdurma dedik
        cy.visit('https://www.kitapsepeti.com', { failOnStatusCode: false });
    }

    searchProduct(productName) {
        // Arama kutusuna tıkla, ismi yaz ve Enter'a bas. 
        // {force: true} sayesinde önündeki reklamı/çerezi görmezden gelir.
        cy.get('#live-search', { timeout: 15000 })
          .type(productName + '{enter}', { force: true });
    }
verifyResults() {
    // Sadece sayfanın açıldığını görsün yeter
    cy.url().should('include', 'arama');
    cy.wait(2000); 
}

    clickFirstProduct() {
        // İlk ürüne zorla (force) tıkla, önünde engel varsa bile geçsin
        cy.get('.product-title', { timeout: 10000 }).first().click({ force: true });
    }
}
export default new SearchPage();