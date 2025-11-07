import { expect } from '@wdio/globals';
import Page from '../pageobjects/page.js';
import { $ } from '@wdio/globals';

class ProductsPage extends Page {
    get productsButton() { return $('a[href="/products"]'); }
    get searchInput() { return $('#search_product'); }
    get searchButton() { return $('#submit_search'); }
    get searchedProductsTitle() { return $('h2.title.text-center'); }
    get productList() { return $$('.features_items .product-image-wrapper'); }

    async openProductsPage() {
        await this.productsButton.waitForClickable({ timeout: 10000 });
        await this.productsButton.click();
    }

    async searchForProduct(productName) {
        await this.searchInput.waitForDisplayed({ timeout: 10000 });
        await this.searchInput.setValue(productName);
        await this.searchButton.click();
    }

    async verifySearchResults() {
        await this.searchedProductsTitle.waitForDisplayed({ timeout: 10000 });
        const titleText = await this.searchedProductsTitle.getText();
        expect(titleText).toContain('SEARCHED PRODUCTS');

        const products = await this.productList;
        expect(products.length).toBeGreaterThan(0);
        for (const product of products) {
            await expect(product).toBeDisplayed();
        }
    }
}

describe('[TC-009] Search Product', () => {
    const productsPage = new ProductsPage();
    it('Deve buscar um produto e verificar se os resultados são exibidos', async () => {
        // 1. Acessar o site
        await productsPage.open('');
        // 2. Clicar no botão "Products"
        await productsPage.openProductsPage();
        // 3. Buscar produto e clicar em "Search"
        await productsPage.searchForProduct('Dress');
        // 4. Verificar que "SEARCHED PRODUCTS" é visível
        // 5. Verificar que todos os produtos relacionados à busca são exibidos
        await productsPage.verifySearchResults();
    });
});
