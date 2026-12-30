const { test, expect } = require('@playwright/test');

test('First Playwright Test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://google.com/');
    const title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle("Google");
    const searchBox = await page.locator('//textarea[@class="gLFyf"]').nth(0).fill('Playwright');
});

test("Get all Homer's characters", async ({ browser, page }) => {
    await page.goto('https://en.wikipedia.org/wiki/List_of_Homeric_characters');
    await page.waitForLoadState('domcontentloaded');
    const homericNamesElements = await page.locator('//a[(@rel="mw:WikiLink") and (contains(@id,"mw"))]');
    await homericNamesElements.last().textContent();
    const homericNames = await homericNamesElements.allTextContents();
    await console.log(homericNames);
});

test("Get all Greek Gods' Names", async ({ browser, page }) => {
    await page.goto('https://en.wikipedia.org/wiki/List_of_Greek_deities');
    // await page.waitForLoadState('networkidle');
    const homericNamesElements = await page.locator('//a[(@rel="mw:WikiLink") and (contains(@id,"mw"))]');
    await homericNamesElements.last().waitFor;
    const greekGodsNames = await homericNamesElements.allTextContents();
    await console.log(greekGodsNames);
    await expect(greekGodsNames).toContain('Zeus');
});


test("Drop downs", async ({ browser, page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    await page.waitForLoadState('networkidle');
    const dropDownElt = await page.locator("//select[@id='dropdown']");
    await dropDownElt.selectOption({ index: 1 });
    await dropDownElt.selectOption({ label: 'Option 2' });
});

test.only("Radio Buttons", async ({ browser, page }) => {
    await page.goto('https://the-internet.herokuapp.com/radio_buttons');
    await page.waitForLoadState('networkidle');
    const strColor = 'Green', strSport1 = 'Football', strSport2 = 'Hockey';
    await page.pause(2000);
    const redRadioButton = await page.locator("//*[text()='" + strColor + "']/preceding::input[1]");
    
    expect(await redRadioButton.isChecked()).toBeFalsy();
    await redRadioButton.click();
    expect(await redRadioButton.isChecked()).toBeTruthy();

    const sportRadioButton = await page.locator('//input[text() = "*" + strSport1 + "*"]');
    await sportRadioButton.click();
    expect(await sportRadioButton.isChecked()).toBeTruthy();
    sportRadioButton = await page.getByText("*" + strSport2 + "*");
    await sportRadioButton.click();
    expect(await sportRadioButton.isdisabled()).toBeTruthy();
});