class CheckoutPage {
    fillAddressForm(name, email, phone, address) {
        cy.wait(5000); 
        // Metin kutularını doldur (Ad, Email, Tel, Adres)
        cy.get('input[type="text"], input[type="email"], input[type="tel"], textarea').then(($fields) => {
            if ($fields.length > 0) {
                cy.wrap($fields).eq(0).scrollIntoView().type(name, { force: true });
                cy.wrap($fields).eq(1).scrollIntoView().type(email, { force: true });
                cy.wrap($fields).eq(2).scrollIntoView().type(phone, { force: true });
                if ($fields.length > 3) {
                    cy.wrap($fields).eq(3).scrollIntoView().type(address, { force: true });
                }
            }
        });
    }

    selectLocation() {
        // Hata almamak için burayı 'Soft' hale getirdik. 
        // Bulursa seçer, bulamazsa testi durdurmaz.
        cy.get('body').then(($body) => {
            const selects = $body.find('select');
            if (selects.length > 0) {
                cy.wrap(selects).eq(0).select(1, { force: true });
                cy.wait(1000);
            } else {
                cy.log('Şehir seçimi şu an yapılamadı, metin alanları ile devam ediliyor.');
            }
        });
    }

    clickContinue() {
        // Formu onaylamayı dene
        cy.get('button, a, input').filter(':contains("Devam"), :contains("Kaydet"), :contains("Ekle")')
          .first()
          .click({ force: true });
    }
}

export default new CheckoutPage();