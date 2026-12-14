import { test, expect, USERS } from '../fixtures/pages';

test.describe('Cenário 1 - Autenticação e controle de sessão', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('1.1 Login com sucesso', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.appLogo).toBeVisible();
    await expect(inventoryPage.appLogo).toHaveText('Swag Labs');

    // menu lateral visível e interativo
    await expect(inventoryPage.menuButton).toBeVisible();
    await expect(inventoryPage.menuButton).toBeEnabled();
    await inventoryPage.menuButton.click();
    await expect(inventoryPage.menuPanel).toBeVisible();
    await expect(page.getByTestId('inventory-sidebar-link')).toBeVisible();
    await inventoryPage.closeMenuButton.click();
  });

  test('1.2 Bloqueio de usuário', async ({ page, loginPage }) => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);

    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.'
    );

    // container de erro com a classe visual de alerta
    await expect(loginPage.errorContainer).toBeVisible();
    await expect(loginPage.errorContainer).toHaveClass(/(^|\s)error(\s|$)/);
  });
});