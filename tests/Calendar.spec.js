const {test, expect} = require("@playwright/test");

test('Calendar validations', async ({ page }) => {
    
    const month = "10";
    const date = "15";
    const year = "2026";
    const expectedDate = [month,date,year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(month-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();

    const input = page.locator(".react-date-picker__inputGroup__input");

    for(let i=0; i<expectedDate.length; i++)
    {
        const value = await input.nth(i).inputValue();
        expect(value).toEqual(expectedDate[i]);
    }

})
