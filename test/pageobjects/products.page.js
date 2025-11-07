import Page from './page.js';
import { $$, $, expect } from '@wdio/globals';

export default class ProductsPage extends Page {
  get productsButton() { return $('a[href="/products"]'); }
  get productList() { return $$('.product-image-wrapper'); }
  get continueShoppingButton() { return $('button.close-modal'); }
  get viewCartButton() { return $('a[href="/view_cart"]'); }

  async openProductsPage() {
    await this.productsButton.waitForDisplayed({ timeout: 15000 });
    await this.productsButton.click();
    await browser.waitUntil(
      async () => (await this.productList.length) > 0,
      { timeout: 15000, timeoutMsg: 'Os produtos não carregaram a tempo.' }
    );
  }

  async addProductToCart(index) {
    const product = (await this.productList)[index];
    const addButton = await product.$('a.add-to-cart');
    await product.scrollIntoView();
    await product.moveTo();
    await addButton.waitForClickable({ timeout: 10000 });
    await addButton.click();
  }

  async handleModalIfVisible() {
    const continueButton = await this.continueShoppingButton;
    if (await continueButton.isDisplayed()) {
      await continueButton.waitForClickable({ timeout: 10000 });
      await continueButton.click();
    }
  }

  async viewCart() {
    await this.viewCartButton.waitForClickable({ timeout: 10000 });
    await this.viewCartButton.click();
  }
}
