const {test, expect} = require('@playwright/test');

test('@Website Client page Validation', async ({ page })=>
{
    const email = "TestingEmail@gmail.com";
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";

    //Fill login page with special locators.
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Admin2026*");
    await page.getByRole("button", {name:"Login"}).click();

    //First, Wait For Load State
    await page.waitForLoadState('networkidle');

    //Wait till first element is loaded successfully.
    await page.locator(".card-body b").first().waitFor();
    //Click on Add to cart button with special locators.
    await page.locator(".card-body").filter({hasText: productName}).getByRole("button", {name: "Add to Cart"}).click();

    //Click on Cart button in the right top menu using special locators.
    await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();

    //Wait for the cart page to load with the product.
    await page.locator("div li").first().waitFor();
    //Assert that the product is visible in the cart page using special locators.
    await expect(page.getByText(productName)).toBeVisible();

    //Click on Checkout button using special locators.
    await page.getByRole("button", {name:"Checkout"}).click();

    //Select country from dropdown using special locators.
    await page.getByPlaceholder("Select Country").pressSequentially("Mex", {delay:150});
    await page.getByRole("button", {name: "Mexico"}).click();

    console.log(await page.getByPlaceholder("Select Country").inputValue());

    await expect(page.getByText(email)).toBeVisible();
    //Click on Place Order button using special locators.
    await page.getByText("PLACE ORDER").click();

    await expect(page.getByText("Thankyou for the order.")).toBeVisible();


    const orderIdChar = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const orderIrArray = orderIdChar.split(" ");
    const orderId = orderIrArray[2];

    console.log(orderId);

    await page.getByRole("listitem").getByRole("button", {name: "ORDERS"}).click();
    await page.locator("tbody").first().waitFor();
    // const rows = page.locator("tbody tr");

    await page.locator("tbody tr").filter({hasText: orderId}).getByRole("button", {name: "View"}).click();

    const orderIDDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIDDetails)).toBeTruthy();

    //await page.pause();
});
