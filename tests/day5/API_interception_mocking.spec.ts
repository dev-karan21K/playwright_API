import test, { expect } from '@playwright/test';

test('Mocking API response', async({page}) => {
    // https://demo.playwright.dev/api-mocking/api/v1/fruits

    await page.route('**/api/v1/fruits', async(route) => {
        const fakeresjson = [
            { name: 'XYZ', id: 1 },
            { name: 'ABC', id: 2 }
        ];

        // step 2: fulfill the request with your mock data
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeresjson)
        })
    })

    // step 3: Go to the page and verify the UI displays the mocked data
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('XYZ')).toBeVisible()
    await expect(page.getByText('ABC')).toBeVisible()
    await page.pause()
})

// modify a live API response
// without mock directly API request
test('Without Mocking API response', async({request}) => {
    const response = await request.get('https://demo.playwright.dev/api-mocking/api/v1/fruits')

    expect(response.ok()).toBeTruthy()
    expect(response.status()).toBe(200)

    const fruits = await response.json()
    console.log('Fruits:', fruits);
})


test('modify a live response', async({page}) => {
    await page.route('**/api/v1/fruits', async(route) => {
        // 1 fetch the actual response from the server
        const response = await route.fetch()
        let json = await response.json()

        console.log(json);
        // 2 append or patch the real data
        json.push({name: 'XYZ', id: 100})

        console.log('after==>',json);

        // 3 fulfill the route with the modified data
        await route.fulfill({
            response, 
            json
        })
    })

    await page.goto('https://demo.playwright.dev/api-mocking/')
    await expect(page.getByText('XYZ')).toBeVisible()
})

// network interception - block specific image extensions
test('Blocking of images', async({page}) => {
    // block the images .png .jpg .jpeg gif svg webp
    await page.route("**/*.{png,jpg,jpeg,gif,svg,webp}", async(route) => {
        console.log(route.request().url());
        await route.abort()
    }) 
    // await page.goto('https://demoblaze.com/')
    await page.goto('https://www.amazon.in/')
    await page.pause()
    await page.reload()
})