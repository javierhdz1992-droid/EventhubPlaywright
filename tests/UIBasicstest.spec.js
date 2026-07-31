const {test, expect} = require('@playwright/test');

test('Browser Context-Validating Error login', async ({ browser })=>
{
    //chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    //get title - assertion
    console.log(await page.title());

    const userName = page.locator("#username");
    const signInBtn = page.locator("#signInBtn");
    const passWord = page.locator("[type='password']");

    await userName.fill("rahulshetty");
    await passWord.fill("learning");
    await signInBtn.click();
    //wait until this locator shown up page
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    //await userName.fill("");
    //await passWord.fill("");
    await userName.fill("rahulshettyacademy");
    await passWord.fill("Learning@830$3mK2");
    await signInBtn.click();
});

test('Browser Context-Validating Success login', async ({ browser })=>
{
    //chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const passWord = page.locator("[type='password']");
    const signInBtn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    //get title - assertion
    console.log(await page.title());

    await userName.fill("rahulshettyacademy");
    await passWord.fill("Learning@830$3mK2");
    await signInBtn.click();

    //wait until this locator shown up page
    //To access to multiple elements by first element method or indexes.
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});

test('UI Controls', async ({ page })=>
{   
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    //await page.setViewportSize({ width: 1500, height: 1080 });

    const userName = page.locator("#username");
    const passWord = page.locator("[type='password']");
    const signInBtn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");

    await userName.fill("rahulshettyacademy");
    await passWord.fill("Learning@830$3mK2");
    //await signInBtn.click();

    //Drowdown Method
    
    await dropdown.selectOption("consult");

    //Radio Button Method
    //Select last opcion of radio buttons
    await page.locator(".radiotextsty").last().click();
    //Once radio button is selected, It shows popup, Just click in Okey button.
    await page.locator("#okayBtn").click();
    //Assertion to check if last opcion was checked.
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    //Print If last option was checked.
    console.log(await page.locator(".radiotextsty").last().isChecked());

    //Click to accept terms
    await page.locator("#terms").click();
    //await page.pause();
    await expect (page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    //Verify If link exist
    await expect(documentLink).toHaveAttribute("class", "blinkingText");


});

test('Child windows handle', async ({ browser })=>{

    //chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("#username");
    const passWord = page.locator("[type='password']");
    const signInBtn = page.locator("#signInBtn");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    //Handle second page once click and second URL is opened.
    const [newPage] = await Promise.all([   
        context.waitForEvent('page'),//Listen for any new page pending,rejected,fulfilled
        documentLink.click(),
    ])

    //await newPage.pause();
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    console.log(arrayText);
    const domain = arrayText[1].split(" ")[0]
    console.log(domain);
    
    await page.locator("#username").fill(domain);
    await page.pause();
    console.log(await page.locator("#username").inputValue());

});


test('Page Playwright test', async ({ page })=>
{
    await page.goto("https://google.com");

    //get title - assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

