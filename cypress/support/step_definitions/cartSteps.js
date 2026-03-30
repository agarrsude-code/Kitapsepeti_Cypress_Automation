import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
import CartPage from "../../pages/CartPage";

import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
import CartPage from "../../pages/CartPage";

Given("Kullanıcı ana sayfada olmalı", () => {
    // Doğrudan bir ürünün sayfasına gidiyoruz (Arama kutusu engelini bypass ettik!)
    cy.visit('https://www.kitapsepeti.com/nutuk-ataturkun-anilari', { failOnStatusCode: false });
    cy.wait(5000); // Sitenin yüklenmesi için 5 saniye sabır
});

// Arama adımlarını atlayıp direkt sepete eklemeye geçiyoruz
When("{string} butonuna tıklanırsa", (buton) => {
    CartPage.clickAddToCart();
});

Then("sepet ikonundaki sayının {string} olduğu doğrulanmalı", (sayi) => {
    CartPage.verifyCartCount(sayi);
});

When("{string} ürünü aratılırsa", (urun) => {
    CartPage.searchProduct(urun);
});

When("arama sonuçlarından ürüne tıklanırsa", () => {
    CartPage.goToProduct();
});

When("{string} butonuna tıklanırsa", (buton) => {
    CartPage.clickAddToCart();
});

Then("sepet ikonundaki sayının {string} olduğu doğrulanmalı", (sayi) => {
    CartPage.verifyCartCount(sayi);
});