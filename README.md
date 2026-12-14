# Swag Labs - Automação de Testes (Playwright + TypeScript)

Testes E2E e de regressão para https://www.saucedemo.com usando **Page Object Model**.

## Estrutura

- `pages/`: Page Objects (seletores + ações de cada tela)
- `fixtures/`: injeção dos Page Objects e credenciais de teste
- `tests/`: specs de login, compra E2E e validações de checkout
- `playwright.config.ts`: timeouts, relatório HTML e screenshots em falha

## Decisões

- **Seletores estáveis**: `data-test` (via `getByTestId`) e IDs; nenhum XPath absoluto.
- **Sem sleeps**: auto-waiting do Playwright + `expect` com retry e timeout configurado.
- **Evidências**: relatório HTML (`playwright-report/`), screenshot, vídeo e trace em falhas.
- **Preços em centavos** para evitar erros de ponto flutuante na soma.
- **Tratamento de lentidão**: `expect.timeout` 10s, `actionTimeout` 10s, `navigationTimeout` 20s, retry em CI.

## Como executar

    npm install
    npx playwright install chromium
    npm test
    npm run report

## Cenários

1. Login com sucesso / usuário bloqueado
2. Compra E2E (ordena Z→A, adiciona os 2 primeiros, valida badge, carrinho, soma e mensagem final)
3. Campos obrigatórios do checkout (First Name, Last Name, Postal Code)

## Evidências

- Relatório HTML: `npx playwright show-report` (gerado em `playwright-report/`).
- Screenshots de cada teste: pasta `evidences/`.
- Em falhas, o Playwright também guarda screenshot, vídeo e trace em `test-results/`.
- O GitHub Actions executa os testes a cada push e publica o relatório como artefato.