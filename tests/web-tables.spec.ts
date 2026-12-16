import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Owners' }).click()
    await page.getByRole('link', { name: 'Search' }).click()
})

test('Validate the pet name city of the owner', async ({ page }) => {

   // locate the owner by the name "Jeff Black". 
   // Add the assertions that this owner is from the city of "Monona" 
   // and he has a pet with a name "Lucky"
});

test('Validate owners count of the Madison city', async ({ page }) => {

// In the list of Owners, locate all owners who live in the city of "Madison". 
// Add the assertion that the total number of owners should be 4

});