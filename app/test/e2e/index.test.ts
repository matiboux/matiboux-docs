import { test, expect } from '@playwright/test'

test('renders the home page', async ({ page }) =>
{
	await page.goto('/')
	await expect(page).toHaveTitle('Welcome | Matiboux Docs')
	await expect(
		page.getByText('Welcome to the documentation site for my projects!', { exact: true }).first(),
	).toBeVisible()
});

test('falls back to English content on the French home page', async ({ page }) =>
{
	await page.goto('/fr/')
	await expect(page).toHaveTitle('Welcome | Matiboux Docs')
	await expect(
		page.getByText('Welcome to the documentation site for my projects!', { exact: true }).first(),
	).toBeVisible()
});

test('switches locale from the language select', async ({ page }) =>
{
	await page.goto('/')
	await page.locator('starlight-lang-select select').first().selectOption({ label: 'Français' })
	await expect(page).toHaveURL(/\/fr\/$/)
	await expect(page).toHaveTitle('Welcome | Matiboux Docs')
});

test('shows the 404 page for unknown routes', async ({ page }) =>
{
	const response = await page.goto('/does-not-exist')
	expect(response?.status()).toBe(404)
});
