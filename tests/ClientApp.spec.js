const {test, expect} = require('@playwright/test');

test('@Website Client page Validation', async ({ page })=>
{
    const email = "TestingEmail@gmail.com";
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";


    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Admin2026*");
    await page.locator("[value='Login']").click();
    
    //Wait forms for multiple elements.

    //First, Wait For Load State
    await page.waitForLoadState('networkidle');

    //Wait till first element is loaded successfully.
    //await page.locator(".card-body b").first().waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
    
    console.log(titles);
    const count = await products.count();

    //Zara Coat 3 Select product.
    for(let i=0; i<count; ++i)
    {
        if ( await products.nth(i).locator("b").textContent() === productName){
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    await page.locator("[placeholder*='Country']").pressSequentially("Mex", {delay:150});

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();

    //console.log(dropdown.isVisible());

    const optionsCount = await dropdown.locator("button").count();
    for(let i=0; i<optionsCount; ++i){
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text.trim() === "Mexico"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    console.log(await page.locator("[placeholder*='Country']").inputValue());

    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");


    for(let i=0; i< await rows.count(); ++i){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIDDetails = await page.locator(".col-text").textContent();
    console.log(orderIDDetails);
    expect(orderId.includes(orderIDDetails)).toBeTruthy();

    //await page.pause();
});
