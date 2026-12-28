const {test, expect} = require('@playwright/test');

test('First Playwright Test', async ({browser}) => 
{
    const context = await browser.newContext();    
    const page = await context.newPage();
    await page.goto('https://google.com/');
    const title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle("Google");
    const searchBox = await page.locator('//textarea[@class="gLFyf"]').nth(0).fill('Playwright');
});

test("Get all Homer's characters", async ({browser,page}) => 
{
    await page.goto('https://en.wikipedia.org/wiki/List_of_Homeric_characters');
    await page.waitForLoadState('domcontentloaded');
    const homericNamesElements = await page.locator('//a[(@rel="mw:WikiLink") and (contains(@id,"mw"))]');
    await homericNamesElements.last().textContent();
    const homericNames = await homericNamesElements.allTextContents();
    await console.log(homericNames);
});

test.only("Get all Greek Gods' Names", async ({browser,page}) =>{
    await page.goto('https://en.wikipedia.org/wiki/List_of_Greek_deities');
    // await page.waitForLoadState('networkidle');
    const homericNamesElements = await page.locator('//a[(@rel="mw:WikiLink") and (contains(@id,"mw"))]');
    await homericNamesElements.last().waitFor;
    const greekGodsNames = await homericNamesElements.allTextContents();
    await console.log(greekGodsNames);
    await expect(greekGodsNames).toContain('Zeus');
});