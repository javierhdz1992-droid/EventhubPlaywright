const {test, expect} = require('@playwright/test');

const url = "https://eventhub.rahulshettyacademy.com";
const email = "TestingEmail@gmail.com";
const password =  "Admin2026*";

test('Single ticket booking is eligible for refund', async ({ page }) => {

    //Step 1 - Login and navigate to booking page
    await loginAndGoToBooking(page);

    //Step 2 - Book first event with 1 ticket (default).
    await page.goto(`${url}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();
    await page.getByLabel('Full Name').fill("Test User");
    await page.getByLabel('Email').fill("testemail@gmail.com");
    await page.getByLabel('Phone').fill("1234567890");
    await page.locator(".confirm-booking-btn").click();


    //Step 3 Navigate to booking detail.
    await page.getByRole('link', {name: 'View My Bookings'}).click();
    await expect(page).toHaveURL(`${url}/bookings`);
    await page.getByRole('link', {name: 'View Details'}).first().click();
    await expect(page.getByText('Booking Information')).toBeVisible();

    //Step 4 - Validate booking ref.
    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const evenTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(evenTitle.charAt(0));

    //Step 5 - Check refund eligibility
    await page.locator('#check-refund-btn').click();
    //Spinner must apprear immediately
    await expect(page.getByTestId('refund-spinner')).toBeVisible();
    //Wait for spinner to disapper after 4s.
    await expect(page.getByTestId('refund-spinner')).not.toBeVisible({timeout:6000});

    //Step 6 - Validate result.
    //Validate elegible message
    const result = page.locator('#refund-result');
    await expect(result).toBeVisible();
    await expect(result).toContainText('Eligible for refund.');
    await expect(result).toContainText('Single-ticket bookings qualify for a full refund.');
});

test('Group ticket booking is NOT eligible for refund', async ({ page }) => {

    //Step 1 - Login and navigate to booking page
    await loginAndGoToBooking(page);

    //Step 2 - Book first event with 1 ticket (default).
    await page.goto(`${url}/events`);
    await page.getByTestId("event-card").first().getByTestId("book-now-btn").click();

    //Increase tickets count to 3 (1 default + 2 clicks)
    await page.locator('button:has-text("+")').click(); //Increase ticket count to 2
    await page.locator('button:has-text("+")').click(); //Increase ticket count to 3

    //Fill other details and submit booking
    await page.getByLabel('Full Name').fill("Test User");
    await page.getByLabel('Email').fill("testemail@gmail.com");
    await page.getByLabel('Phone').fill("1234567890");
    await page.locator(".confirm-booking-btn").click();


    //Step 3 Navigate to booking detail.
    await page.getByRole('link', {name: 'View My Bookings'}).click();
    await expect(page).toHaveURL(`${url}/bookings`);
    await page.getByRole('link', {name: 'View Details'}).first().click();
    await expect(page.getByText('Booking Information')).toBeVisible();

    //Step 4 - Validate booking ref.
    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const evenTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(evenTitle.charAt(0));

    //Step 5 - Check refund eligibility
    await page.locator('#check-refund-btn').click();
    //Spinner must apprear immediately
    await expect(page.getByTestId('refund-spinner')).toBeVisible();
    //Wait for spinner to disapper after 4s.
    await expect(page.getByTestId('refund-spinner')).not.toBeVisible({timeout:6000});

    //Step 6 - Validate result.
    //Validate elegible message
    const result = page.getByTestId('refund-result');
    await expect(result).toBeVisible();
    await expect(result).toContainText('Not eligible for refund.');
    await expect(result).toContainText(' Group bookings (3  tickets) are non-refundable.');
    
});

async function loginAndGoToBooking(page){
    await page.goto(`${url}/login`);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.locator("#login-btn").click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
}