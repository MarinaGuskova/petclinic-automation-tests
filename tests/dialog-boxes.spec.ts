import { test, expect } from '@playwright/test'

test('Add and delete pet type', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Pet Types' }).click()
    await expect(page.getByRole('heading')).toHaveText('Pet Types')
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.locator('app-pettype-add h2')).toHaveText('New Pet Type')
    await expect(page.locator('#pettype label')).toHaveText('Name')
    await expect(page.locator('#name')).toBeVisible()
    await page.locator('#name').fill('pig')
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('row').last().getByRole('textbox')).toHaveValue('pig')
    page.on('dialog', async dialog => {
        expect(dialog.message()).toEqual('Delete the pet type?')
        await dialog.accept()
    })
    const deletePetTypeResponse = page.waitForResponse(response =>
        response.url().includes('/api/pettypes/') && response.request().method() === 'DELETE'
    )
    await page.getByRole('row').last().getByRole('button', { name: 'Delete' }).click()
    expect((await deletePetTypeResponse).status()).toEqual(204)
    await expect(page.getByRole('row').last().getByRole('textbox')).not.toHaveValue('pig')
});
