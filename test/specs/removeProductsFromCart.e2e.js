import ProductsPage from '../pageobjects/products.page.js';
import CartPage from '../pageobjects/cart.page.js';

describe('[TC-017] Remove Products From Cart', () => {
  const productsPage = new ProductsPage();
  const cartPage = new CartPage();

  it('Deve remover um produto do carrinho com sucesso', async () => {
    // Abre página de produtos
    await productsPage.openProductsPage();

    // Adiciona dois produtos
    await productsPage.addProductToCart(0);
    await productsPage.continueShopping();
    await productsPage.addProductToCart(1);
    await productsPage.viewCart();

    // Confirma que há produtos no carrinho
    await cartPage.verifyProductsInCart();

    // Remove o primeiro produto
    await cartPage.removeProductFromCart(0);
    await browser.pause(2000);

    // Verifica se o produto foi removido
    const remainingItems = await cartPage.cartItems;
    await expect(remainingItems.length).toBe(1);

    // Remove o segundo produto
    await cartPage.removeProductFromCart(0);
    await browser.pause(2000);

    // Verifica se o carrinho está vazio
    await cartPage.verifyCartIsEmpty();
  });
});
