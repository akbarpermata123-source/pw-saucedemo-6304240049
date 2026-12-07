import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

for (const username of users) {
  test.describe(`Skenario E2E untuk ${username}`, () => {
    test(`urutkan harga termurah (${username})`, async ({ loginPage, inventoryPage }) => {
      // Bug pada problem_user: fitur pengurutan produk (sort) tidak berfungsi dan memunculkan alert error
      if (username === 'problem_user') test.fail();

      await loginPage.goto();
      await loginPage.login(username, PASSWORD);
      await inventoryPage.sortBy('lohi');

      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test(`isi form checkout sampai halaman Overview (${username})`, async ({
      loginPage, inventoryPage, cartPage, checkoutPage, page,
    }) => {
      // Bug pada problem_user: kolom Last Name menimpa kolom First Name sehingga form gagal divalidasi
      if (username === 'problem_user') test.fail();

      await loginPage.goto();
      await loginPage.login(username, PASSWORD);
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInformation({
        firstName: 'Ahmad',
        lastName: 'Akbar',
        postalCode: '28711',
      });

      await expect(page).toHaveURL(/checkout-step-two\.html/);
    });
  });
}