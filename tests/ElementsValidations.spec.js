const {test, expect} = require ('@playwright/test');

test('Popup Validations', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    //alert handling in playwrtight, first create an event listener for the dialog, then trigger the dialog by clicking the button, 
    //.and finally accept the dialog in the event listener callback
    //await page.pause();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    // to handle iFrames, first locate iFrame locator, in this case is iFrame id
    const framePage = page.frameLocator("#courses-iframe");

    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
});