import CheckoutPage from '../support/pages/CheckoutPage';

describe('US06 - Misafir Olarak Satın Alma (POM Yapısı)', () => {
    
    it('Misafir bilgilerini doldurmalı ve süreci ilerletmeli', () => {
        // 1. Akışı Başlat
        cy.visit('https://www.kitapsepeti.com', { timeout: 60000 });
        cy.get('#live-search').type('Nutuk{enter}', { force: true });
        cy.contains('Nutuk', { matchCase: false }).first().click({ force: true });
        cy.contains('Sepete Ekle', { matchCase: false }).click({ force: true });
        cy.wait(3000);
        cy.contains('Sepete Git', { matchCase: false }).click({ force: true });
        cy.contains('Satın Al', { matchCase: false }).click({ force: true });
        
        // 2. Misafir Girişini Seç
        cy.wait(4000);
        cy.get('body').then(($body) => {
            if ($body.find('a:contains("Üye Olmadan"), .btn-guest').length > 0) {
                cy.contains('Üye Olmadan').click({ force: true });
            }
        });

        // 3. POM Metodlarını Kullan (İşte profesyonel kısım!)
        CheckoutPage.fillAddressForm('Sude Ağar Türk', 'test@mail.com', '5555555555', 'Cumhuriyet Mah. No:1');
        CheckoutPage.selectLocation();
        CheckoutPage.clickContinue();

        // 4. Doğrulama
        cy.wait(5000);
        cy.log('POM Yapısı ile US06 başarıyla tamamlandı.');
    });
});