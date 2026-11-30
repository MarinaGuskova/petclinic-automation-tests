import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: ' Owners' }).click()
    await page.getByRole('link', { name: ' Search' }).click()
    await expect(page.getByRole('heading')).toHaveText('Owners')

})

test('Validate selected pet types from the list', async ({ page }) => {
    await page.getByRole('row', { name: 'George Franklin' }).locator('a').click()
    await expect(page.locator('.ownerFullName')).toHaveText('George Franklin')
    await page.getByRole('cell', { name: 'Leo' }).getByRole('button', { name: 'Edit Pet' }).click()
    await expect(page.getByRole('heading')).toHaveText(' Pet ')
    await expect(page.locator('#owner_name')).toHaveValue('George Franklin')
    await expect(page.locator('#type1')).toHaveValue('cat')
    const allListValues = await page.getByRole('combobox').locator('option').allTextContents()
    for (const value of allListValues) {
        await page.getByRole('combobox').selectOption(value)
        await expect(page.locator('#type')).toHaveValue(value)
    }
});

test('Validate the pet type update', async ({ page }) => {
    const rosyCell = page.getByRole('cell', { name: 'Rosy' })
    async function updatePetType(newType: string) {
        await page.getByRole('combobox').selectOption(newType)
        await expect(page.locator('#type1')).toHaveValue(newType)
        await expect(page.getByRole('combobox')).toHaveValue(newType)
        await page.getByRole('button', { name: 'Update Pet' }).click()
        await expect(rosyCell).toContainText(newType)
    }
    await page.getByRole('row', { name: 'Eduardo Rodriquez' }).locator('a').click()
    await rosyCell.getByRole('button', { name: 'Edit Pet' }).click()
    await expect(page.locator('#name')).toHaveValue('Rosy')
    await expect(page.locator('#type1')).toHaveValue('dog')
    await updatePetType('bird')
    await rosyCell.getByRole('button', { name: 'Edit Pet' }).click()
    await updatePetType('dog')
});