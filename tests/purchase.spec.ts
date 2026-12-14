import { test, expect, USERS } from '../fixtures/pages';

test.describe('Cenário 2 - Fluxo completo de compra (E2E)', () => {
  test('Compra de dois produtos com ordenação e validação do total', async ({
    page, loginPage, inventoryPage, cartPage,
    checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage,
  }) => {
    // 1. Login
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);

    // 2. Ordena (Name Z to A) e adiciona os dois primeiros da lista ordenada
    await inventoryPage.sortBy('za');
    const selected = await inventoryPage.getFirstProducts(2);
    await inventoryPage.addFirstProducts(2);

    // 3. Badge do carrinho = 2
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // 4. Carrinho contém exatamente os produtos escolhidos
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText(selected.map((p) => p.name));
    await cartPage.checkout();

    // 5. Dados do checkout
    await expect(checkoutInfoPage.title).toHaveText('Checkout: Your Information');
    await checkoutInfoPage.fill({ firstName: 'Maria', lastName: 'Silva', postalCode: '01310-100' });
    await checkoutInfoPage.continue();

    // 6. Overview: soma dos itens == Item total
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.itemNames).toHaveText(selected.map((p) => p.name));

    const expectedSum = selected.reduce((acc, p) => acc + p.price, 0);
    expect(await checkoutOverviewPage.sumItemPrices()).toBe(expectedSum);
    expect(await checkoutOverviewPage.getSubtotal()).toBe(expectedSum);
    await checkoutOverviewPage.finish();

    // 7. Conclusão
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
    await expect(checkoutCompletePage.completeImage).toBeVisible();
  });
});
