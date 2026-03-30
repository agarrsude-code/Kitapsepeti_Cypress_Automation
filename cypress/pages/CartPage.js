class CartPage {
    // Bu kod: "Tipi search olan veya placeholder'ında Ara geçen her şeyi bul" demek
    get searchBox() { 
        return cy.get('input[type="search"], input[type="text"], .search-input').filter(':visible').first(); 
    }
    
    get product() { return cy.contains('Nutuk', { matchCase: false }); }
    get addToCartButton() { return cy.contains('Sepete Ekle', { matchCase: false }); } 
    get cartCount() { return cy.get('.shopping-cart-count, .cart-count').first(); }

    searchProduct(productName) {
        // Kutuyu bulana kadar 15 saniye sabret diyoruz
        this.searchBox.should('be.visible', {timeout: 15000}).type(productName + '{enter}');
    }

    goToProduct() {
        this.product.first().should('be.visible').click();
    }

    clickAddToCart() {
        this.addToCartButton.should('be.visible').click();
    }

    verifyCartCount(expectedCount) {
        this.cartCount.should('be.visible').and('contain', expectedCount);
    }
}
export default new CartPage();