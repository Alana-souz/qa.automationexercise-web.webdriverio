import Page from './page.js';
import { $, $$, expect, browser } from '@wdio/globals';

export default class CartPage extends Page {
  get cartItems() { return $$('#cart_info_table tbody tr'); }
  get deleteButtons() { return $$('a.cart_quantity_delete'); }
  get emptyCartMessage() { return $('//*[contains(text(), "Cart is empty") or contains(text(), "empty")]'); }

  async verifyProductsInCart() {
    const items = await this.cartItems;
    await expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      await expect(item).toBeDisplayed();
    }
  }

  async removeProductFromCart(index = 0) {
    const buttons = await this.deleteButtons;
    if (buttons.length === 0) {
      throw new Error('Nenhum botão de exclusão encontrado no carrinho.');
    }

    const button = buttons[index];
    await button.scrollIntoView();
    await button.waitForClickable({ timeout: 10000 });
    await button.click();

    // aguarda o item desaparecer da tabela
    await browser.waitUntil(async () => {
      const items = await this.cartItems;
      return items.length < buttons.length;
    }, {
      timeout: 10000,
      timeoutMsg: 'O produto não foi removido do carrinho dentro do tempo esperado.'
    });
  }

  async verifyCartIsEmpty() {
    await this.emptyCartMessage.waitForDisplayed({ timeout: 10000 });
    await expect(this.emptyCartMessage).toBeDisplayed();
  }
}
