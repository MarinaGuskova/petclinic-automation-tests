import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
});

test.describe('Owners table', () => {
    test.beforeEach(async ({ page }) => {
        await page.getByRole('button', { name: 'Owners' }).click()
        await page.getByRole('link', { name: 'Search' }).click()
    });

    test('Validate the pet name city of the owner', async ({ page }) => {
        await expect(page.getByRole('row', { name: 'Jeff Black' }).locator('td').nth(2)).toHaveText('Monona')
        await expect(page.getByRole('row', { name: 'Jeff Black' }).locator('td').last()).toHaveText('Lucky')
    });

    test('Validate owners count of the Madison city', async ({ page }) => {
        const madisonOwners = page.getByRole('row').filter({ has: page.locator('td').nth(2).getByText('Madison') })
        await expect(madisonOwners).toHaveCount(4)
    });

    test('Validate search by Last Name', async ({ page }) => {
        const lastNames = ["Black", "Davis", "Es", "Playwright"]
        for (let lastName of lastNames) {
            await page.locator('#lastName').fill(lastName)
            await page.getByRole('button', { name: 'Find Owner' }).click()
            if (lastName == "Playwright") {
                await expect(page.locator('#search-owner-form + div')).toHaveText('No owners with LastName starting with "Playwright"')
            } else {
                await expect(page.locator('.ownerFullName').first()).toContainText(lastName)
                const ownerNameCells = await page.locator('.ownerFullName').all()
                for (let ownerName of ownerNameCells) {
                    await expect(ownerName).toContainText(lastName)
                }
            }
        }
    });

    test('Validate phone number and pet name on the Owner Information page', async ({ page }) => {
        const ownerByPhone = page.getByRole('row').filter({ has: page.locator('td').nth(3).getByText('6085552765') })
        const petName = (await ownerByPhone.locator('td').last().textContent()) ?? ''
        await ownerByPhone.getByRole('link').click()
        await expect(page.getByRole('row', { name: 'Telephone' }).locator('td')).toHaveText('6085552765')
        await expect(page.locator('app-pet-list dd').first()).toHaveText(petName)

    });

    test('Validate pets of the Madison city', async ({ page }) => {
        const petNames = []
        const madisonRows = page.getByRole('row').filter({ has: page.locator('td').nth(2).getByText('Madison') })
        await expect(madisonRows.first()).toBeVisible()
        for (const row of await madisonRows.all()) {
            const petName = await row.locator('td').last().textContent()
            petNames.push(petName?.trim() ?? '')
        }
        expect(petNames).toEqual(['Leo', 'George', 'Mulligan', 'Freddy'])
    });
});

test('Validate specialty update', async ({ page }) => {
    await page.getByRole('button', { name: 'Veterinarians' }).click()
    await page.getByRole('link', { name: 'All' }).click()
    await expect(page.getByRole('row', { name: 'Rafael Ortega' }).locator('td').nth(1)).toHaveText('surgery')
    await page.getByRole('link', { name: 'specialties' }).click()
    await expect(page.getByRole('heading')).toHaveText('Specialties')
    const surgeryInputId = await page.getByRole('row', { name: 'surgery' }).getByRole('textbox').getAttribute('id')
    await page.getByRole('row', { name: 'surgery' }).getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByRole('heading')).toHaveText('Edit Specialty')
    await expect(page.getByRole('textbox')).toHaveValue('surgery')
    await page.getByRole('textbox').fill('dermatology')
    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.locator(`[id="${surgeryInputId}"]`)).toHaveValue('dermatology')
    await page.getByRole('button', { name: 'Veterinarians' }).click()
    await page.getByRole('link', { name: 'All' }).click()
    await expect(page.getByRole('row', { name: 'Rafael Ortega' }).locator('td').nth(1)).toHaveText('dermatology')
    await page.getByRole('link', { name: 'specialties' }).click()
    await page.getByRole('row', { name: 'dermatology' }).getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByRole('textbox')).toHaveValue('dermatology')
    await page.getByRole('textbox').fill('surgery')
    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.locator(`[id="${surgeryInputId}"]`)).toHaveValue('surgery')
});

test('Validate specialty lists', async ({ page }) => {
    await page.getByRole('link', { name: 'specialties' }).click()
    await page.getByRole('button', { name: 'Add' }).click()
    await page.locator('#name').fill('oncology')
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByRole('row').last().getByRole('textbox')).toHaveValue('oncology')
    const specialties = []
    for (const row of await page.locator('tbody tr').all()) {
        specialties.push(await row.getByRole('textbox').inputValue())
    }
    await page.getByRole('button', { name: 'Veterinarians' }).click()
    await page.getByRole('link', { name: 'All' }).click()
    await page.getByRole('row', { name: 'Sharon Jenkins' }).getByRole('button', { name: 'Edit Vet' }).click()
    await page.locator('.dropdown-display').click()
    const dropdownSpecialties = await page.locator('.dropdown-content label').allInnerTexts()
    expect(dropdownSpecialties).toEqual(specialties)
    await page.getByRole('checkbox', { name: 'oncology' }).check()
    await page.locator('.dropdown-display').click()
    await page.getByRole('button', { name: 'Save Vet' }).click()
    await expect(page.getByRole('row', { name: 'Sharon Jenkins' }).locator('td').nth(1)).toHaveText('oncology')
    await page.getByRole('link', { name: 'specialties' }).click()
    await page.getByRole('row', { name: 'oncology' }).getByRole('button', { name: 'Delete' }).click()
    await expect(page.getByRole('row', { name: 'oncology' })).toHaveCount(0)
    await page.getByRole('button', { name: 'Veterinarians' }).click()
    await page.getByRole('link', { name: 'All' }).click()
    await expect(page.getByRole('row', { name: 'Sharon Jenkins' }).locator('td').nth(1)).toBeEmpty()
});