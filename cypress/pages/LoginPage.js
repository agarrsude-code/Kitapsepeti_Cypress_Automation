class LoginPage {
    visit() {
        cy.visit('https://www.kitapsepeti.com/uye-girisi', { failOnStatusCode: false });
    }

    login(email, password) {
        cy.wait(3000); 

        // E-posta
        cy.get('input[type="email"]', { timeout: 10000 })
          .first()
          .type(email, { force: true });
        
        // Şifre
        cy.get('input[type="password"]')
          .first()
          .type(password, { force: true });
        
        // Giriş Yap butonu (Varlığını kontrol et ve zorla bas)
        cy.contains('button', 'Giriş Yap', { timeout: 10000 })
          .should('exist') 
          .click({ force: true });
    }
}

export default new LoginPage();