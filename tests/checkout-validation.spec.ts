import { test, expect, USERS } from '../fixtures/pages';

test.describe('Cenário 3 - Campos obrigatórios no checkout', () => {
  test.beforeEach(async ({ page, loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);

    await inventoryPage.addFirstProducts(1);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('3.1 Nome ausente', async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('3.2 Sobrenome ausente', async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.fill({ firstName: 'Maria' });
    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText('Error: Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('3.3 Código postal ausente', async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.fill({ firstName: 'Maria', lastName: 'Silva' });
    await checkoutInfoPage.continue();
    await expect(checkoutInfoPage.errorMessage).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
