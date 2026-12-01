import { test, expect } from '@fixtures/fixtures';

// "Rs. 1500" -> 1500
const rupees = (text: string): number => Number(text.replace(/\D/g, ''));

test.describe('hybrid: API price, cart total', () => {
  test('a cart line is priced at the API price times the quantity', async ({
    apiClient,
    productsPage,
    cartPage,
  }) => {
    const { products } = await apiClient.getProductsList();
    const product = products[2];
    const quantity = 3;

    await productsPage.openProductDetails(product.id);
    await productsPage.setQuantity(quantity);
    await productsPage.addToCartFromDetails();
    await productsPage.cartModal.waitFor({ state: 'visible' });
    await productsPage.viewCartLink.click();

    await expect(cartPage.quantityFor(product.id)).toHaveText(String(quantity));
    await expect(cartPage.priceFor(product.id)).toHaveText(product.price);
    expect(rupees(await cartPage.totalFor(product.id).innerText())).toBe(
      rupees(product.price) * quantity,
    );
  });
});
