import { test, expect } from '@playwright/test';
import { AreasPage } from '../../../pages/areas.page';

let areas: AreasPage;

test.beforeEach(async ({ page }) => {
  areas = new AreasPage(page);
  await areas.open();
});

test('valid login reaches collection area setup', async () => {
  await expect(areas.heading()).toBeVisible();
});

test('no areas are selected at first', async () => {
  await expect(areas.count(0)).toBeVisible();
});

test('selecting one area updates the count', async () => {
  await areas.area('USC Talamban Campus').click();
  await expect(areas.count(1)).toBeVisible();
});

test('selecting two areas updates the count to 2', async () => {
  await areas.area('USC Talamban Campus').click();
  await areas.area('Rosewood Residence').click();
  await expect(areas.count(2)).toBeVisible();
});

test('clear removes every selection', async () => {
  await areas.selectAll().click();
  await areas.clear().click();
  await expect(areas.count(0)).toBeVisible();
});

test('continue is disabled with no areas', async () => {
  await expect(areas.continueButton()).toBeDisabled();
});

test('continue is enabled after selecting an area', async () => {
  await areas.area('Rosewood Residence').click();
  await expect(areas.continueButton()).toBeEnabled();
});

test('search shows only the matching area', async () => {
  await areas.search().fill('Rosewood');
  await expect(areas.area('Rosewood Residence')).toBeVisible();
  await expect(areas.area('Garnetville Subdivision')).toBeHidden();
});

test('search with no match hides the areas', async () => {
  await areas.search().fill('zzzz');
  await expect(areas.area('Rosewood Residence')).toBeHidden();
});

test('collection destination is displayed', async ({ page }) => {
  await expect(page.getByText('SRP Dumpsite')).toBeVisible();
});

test('logout leaves the setup screen', async () => {
  await areas.logout().click();
  await expect(areas.heading()).toBeHidden();
});