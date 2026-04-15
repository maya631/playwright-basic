import { test, expect } from '@playwright/test';

let url : string = 'https://the-internet-5chk.onrender.com/';

test('Getting the title of the page', async ({ page }) => {
    await page.goto(url);
   // await page.waitForTimeout(3000);

    let actualTitle = await page.title();
    console.log('Actual Title: ' + actualTitle);

    await expect(page).toHaveTitle("Practice");
});

test('Getting the URL of the page', async ({ page }) => {
    await page.goto(url);
    //await page.waitForTimeout(3000);
    let actualURL = page.url();
    console.log('Actual URL: ' + actualURL);

    //await expect(page).toHaveURL(url);
});

test('Setting viewport size', async ({ page }) => {
    await page.goto(url);
    //await page.waitForTimeout(3000);
    await page.setViewportSize({ width: 1080, height:1220 });
    //await page.waitForTimeout(3000);

});


test('Getting the text of the element', async ({ page }) => {
    await page.goto(url);
    //await page.waitForTimeout(3000);            

    let actualText = await page.locator('h1').textContent();
    console.log('Actual Text: ' + actualText);
    await expect(page.locator('h1')).toHaveText("Test Automation Practice");
});

test('Getting the attribute value of the element', async ({ page }) => {
    await page.goto(url);
    await page.waitForTimeout(3000);
    let actualAttributeValue = await page.locator('a').getAttribute('href'); // error, 
    await page.waitForTimeout(3000);
    console.log('Actual Attribute Value: ' + actualAttributeValue);
    await expect(page.locator('a')).toHaveAttribute('href', url);
});