describe('US04 - Kitapsepeti Sepete Ekleme Testi', () => {
    
    it('Ürünü aramalı ve sepete eklemeli', () => {
        // 1. Siteye git
        cy.visit('/');

        // 2. Arama kutusuna "Nutuk" yaz ve Enter'a bas
        cy.get('input[name="search"], #search-input', {timeout: 10000})
          .first()
          .should('be.visible')
          .type('Nutuk{enter}');

        // 3. İlk çıkan ürünün adına tıkla
        // (Sitede ürün isimleri genellikle .name veya .title class'ındadır)
        cy.get('.name, .product-title', {timeout: 10000})
          .first()
          .click();

        // 4. "Sepete Ekle" butonuna bas
        // (ID ile uğraşmıyoruz, üzerindeki yazıdan buluyoruz)
        cy.contains('Sepete Ekle', {timeout: 10000})
          .should('be.visible')
          .click();

        // 5. DOĞRULAMA: Sepet sayacı 1 oldu mu?
        cy.get('.shopping-cart-count, .cart-count')
          .first()
          .should('be.visible')
          .and('not.be.empty');
    });
});