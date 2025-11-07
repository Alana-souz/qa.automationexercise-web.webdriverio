import { expect, $ } from '@wdio/globals';
import Page from '../pageobjects/page.js';

class HomePage extends Page {
    get productsButton() { return $('a[href="/products"]'); }
    get firstViewProduct() { return $('a[href="/product_details/1"]'); }

    async openSite() {
        await this.open('');
        await browser.maximizeWindow();
    }
}

class ProductDetailPage extends Page {
    get quantityInput() { return $('#quantity'); }
    get addToCartButton() { return $('.btn.btn-default.cart'); }
    get modalViewCartButton() { return $('//u[normalize-space()="View Cart"]/parent::a'); }
    get cartModal() { return $('#cartModal'); }
}

class CartPage extends Page {
    get cartItem() { return $('.cart_info'); }
    // No carrinho, a quantidade é exibida em <button> dentro de .cart_quantity
    get quantityDisplayed() { return $('.cart_quantity button'); }
}

describe('[TC-013] Verify Product Quantity in Cart', () => {
    const homePage = new HomePage();
    const productPage = new ProductDetailPage();
    const cartPage = new CartPage();

    it('Deve adicionar o produto ao carrinho com a quantidade correta', async () => {
        // 1️⃣ Abrir o site
        await homePage.openSite();

        // 2️⃣ Clicar em “Products”
        await homePage.productsButton.waitForClickable({ timeout: 10000 });
        await homePage.productsButton.click();

        // 3️⃣ Abrir o primeiro produto
        await homePage.firstViewProduct.waitForDisplayed({ timeout: 15000 });
        await homePage.firstViewProduct.click();

        // 4️⃣ Alterar quantidade para 4
        await productPage.quantityInput.waitForDisplayed({ timeout: 10000 });
        await productPage.quantityInput.clearValue();
        await productPage.quantityInput.setValue('4');

        // 5️⃣ Clicar em “Add to cart”
        await productPage.addToCartButton.waitForClickable({ timeout: 10000 });
        await productPage.addToCartButton.click();

        // 6️⃣ Esperar o modal e clicar em “View Cart”
        await productPage.cartModal.waitForDisplayed({ timeout: 10000 });
        await productPage.modalViewCartButton.waitForClickable({ timeout: 10000 });
        await productPage.modalViewCartButton.click();

        // 7️⃣ Verificar se o produto aparece no carrinho
        await cartPage.cartItem.waitForDisplayed({ timeout: 10000 });
        expect(await cartPage.cartItem.isDisplayed()).toBe(true);

        // 8️⃣ Pegar a quantidade exibida no carrinho
        await cartPage.quantityDisplayed.waitForDisplayed({ timeout: 10000 });
        const quantityText = await cartPage.quantityDisplayed.getText();

        console.log('Quantidade no carrinho:', quantityText);

        // 9️⃣ Validar que a quantidade é 4
        expect(quantityText).toBe('4');
    });
});
