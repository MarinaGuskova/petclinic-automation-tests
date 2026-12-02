import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Veterinarians' }).click()
    await page.getByRole('link', { name: 'All' }).click()
})

test('Validate selected specialties', async ({ page }) => {
    const specialtiesDropdown = page.locator('.selected-specialties')
    await expect(page.getByRole('heading')).toHaveText('Veterinarians')
    await page.getByRole('row', { name: 'Helen Leary' }).getByRole('button', { name: 'Edit Vet' }).click()
    await expect(specialtiesDropdown).toHaveText('radiology')
    await specialtiesDropdown.click()
    await expect(page.getByRole('checkbox', { name: 'radiology' })).toBeChecked()
    await expect(page.getByRole('checkbox', { name: 'surgery' })).not.toBeChecked()
    await expect(page.getByRole('checkbox', { name: 'dentistry' })).not.toBeChecked()
    await page.getByRole('checkbox', { name: 'surgery' }).check()
    await page.getByRole('checkbox', { name: 'radiology' }).uncheck()
    await expect(specialtiesDropdown).toHaveText('surgery')
    await page.getByRole('checkbox', { name: 'dentistry' }).check()
    await expect(specialtiesDropdown).toHaveText('surgery, dentistry')
});

test('Select all specialties', async ({ page }) => {
    const specialtiesDropdown = page.locator('.selected-specialties')
    await page.getByRole('row', { name: 'Rafael Ortega' }).getByRole('button', { name: 'Edit Vet' }).click()
    await expect(specialtiesDropdown).toHaveText('surgery')
    await specialtiesDropdown.click()
    const checkboxes = page.getByRole('checkbox')
    const availableSpecialties =(await page.locator('.dropdown-content label').allInnerTexts())
    for (const checkbox of await checkboxes.all()) {
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }
    await expect
        .poll(async () => (await specialtiesDropdown.innerText()).split(', ').sort())
        .toEqual(availableSpecialties.sort())
});

test('Unselect all specialties', async ({ page }) => {
    const specialtiesDropdown = page.locator('.selected-specialties')
    await page.getByRole('row', { name: 'Linda Douglas' }).getByRole('button', { name: 'Edit Vet' }).click()
    await expect(specialtiesDropdown).toHaveText('dentistry, surgery')
    await specialtiesDropdown.click()
    const checkboxes = page.getByRole('checkbox')
    for (const checkbox of await checkboxes.all()) {
        await checkbox.uncheck()
        await expect(checkbox).not.toBeChecked()
    }
    await expect(specialtiesDropdown).toBeEmpty()
});