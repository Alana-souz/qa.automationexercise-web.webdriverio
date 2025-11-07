import ProductsPage from '../pageobjects/products.page.js';
import CartPage from '../pageobjects/cart.page.js';

describe('[TC-012] Add Products in Cart', () => {
  const productsPage = new ProductsPage();
  const cartPage = new CartPage();

  it('Deve adicionar dois produtos ao carrinho e validar detalhes', async () => {
    // Abre a página de produtos
    await productsPage.openProductsPage();

    // 🛒 Adiciona o primeiro produto
    await productsPage.addProductToCart(0);
    await browser.pause(1000);

    // Fecha o modal clicando em “Continue Shopping”
    await productsPage.continueShopping();
    await browser.pause(1000);

    // 🛒 Adiciona o segundo produto
    await productsPage.addProductToCart(1);
    await browser.pause(1000);

    // Clica em “View Cart” para acessar o carrinho
    await productsPage.viewCart();
    await browser.pause(2000);

    // ✅ Verifica se há 2 produtos no carrinho
    await cartPage.verifyProductsInCart();
  });
});
