const {test, expect} = require('@playwright/test');

const url = "https://eventhub.rahulshettyacademy.com";
const email = "TestingEmail@gmail.com";
const password =  "Admin2026*";

test('Event validation', async ({ page }) => {
    //login function
    await login(page);

    //Step 2 - Create a new Event
    await page.getByRole('button', {name: 'Admin'}).click();
    await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();

    // Unique title so we can find this exact card later
    const eventTitle = `Test Event ${Date.now()}`;
     // Located by id (explicit on the component)
    await page.locator("#event-title-input").fill(eventTitle);
    // Description — only textarea in the form
    await page.locator("#admin-event-form textarea").fill("Test event description");
    // Located by label (Select auto-generates id from label text)
    await page.getByLabel('City').fill("City Test");
    await page.getByLabel('Venue').fill("Venue test");
    // datetime-local input — located by label, fill with ISO string
    await page.getByLabel('Event Date & Time').fill("2027-12-31T00:00");
    await page.getByLabel('Price').fill("100");
    await page.getByLabel('Total Seats').fill("50");
    // Located by id
    await page.locator("#add-event-btn").click();
    // Wait for the success message to appear
    await expect(page.getByText('Event created!')).toBeVisible();

    console.log(`Created event: "${eventTitle}"`);


    //Step 3 - Find the event card and capture seats.
    await page.locator("#nav-events").click();
    // Located by data-testid
    const eventCards = page.getByTestId("event-card");
    await expect (eventCards.first()).toBeVisible();
    // Scan all visible event cards for the one matching our created title
    const myEvent = eventCards.filter({hasText: eventTitle}).first();
    await expect(myEvent).toBeVisible({timeout: 5000});
    // Scan the card for the text containing "Seats available: X" and extract the number
    const seatsBeforeBooking = parseInt(await myEvent.getByText('seat').first().innerText());
    console.log(`Seats available before booking in the event "${eventTitle}: ${seatsBeforeBooking} "`);

    //Step 4 - Click on Book now.
    await myEvent.getByTestId("book-now-btn").click();

    //Setp 5 - Fill booking form and submit.
    await page.getByLabel('Full Name').fill("Test User");
    await page.locator('#customer-email').fill("testuser@gmail.com");
    await page.getByPlaceholder('+91 98765 43210').fill("1234567890");
    await page.locator(".confirm-booking-btn").click();

    //Step 6 - Verify booking confirmation
    const bookingRef = page.locator('.booking-ref').first();
    await expect(bookingRef).toBeVisible();

    const bookingRefText = (await bookingRef.innerText()).trim();
    expect(bookingRefText.charAt(0)).toBe(eventTitle.trim().charAt(0).toUpperCase());
    console.log(`Booking reference: ${bookingRefText}`);

    //Step 7 - Verify booking reference in My Bookings page
    await page.getByRole('link', {name: 'View My Bookings'}).click();
    await expect(page).toHaveURL(`${url}/bookings`);

    const bookingsCards = page.locator('#booking-card');
    await expect(bookingsCards.first()).toBeVisible();

    // Find the card that contains my bookinmg reference (via CSS class inside the card)
    const matchingCard = bookingsCards.filter({has: page.locator('.booking-ref', {hasText: bookingRefText})});
    await expect(matchingCard).toBeVisible();
    
    //Verify event title also appears in the same card
    await expect(matchingCard).toContainText(eventTitle);

    console.log(`Booking card found in My Bookings for ref: ${bookingRefText}`);

    //Verify seat reduction
    await page.goto(`${url}/events`);
    await expect (eventCards.first()).toBeVisible();

    const updatedCard = eventCards.filter({ hasText: eventTitle}).first();
    await expect(updatedCard).toBeVisible();

    const seatsAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
    console.log(`Seats after booking: ${seatsAfterBooking}`);

    //Booked 1 ticket - count must drop by exactly 1
    expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
})

async function login(page){
    await page.goto(`${url}/login`);
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("Password").fill(password);
    await page.locator("#login-btn").click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
}
