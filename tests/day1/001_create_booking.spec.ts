import { test, expect } from '@playwright/test';
const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create booking with static data', async({ request }) => {
    const requestPayload = {
        firstname: "jim",
        lastname: "Brown",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2023-06-01",
            checkout: "2023-06-10"
        },
        additionalneeds: "Breakfast"
    };

    // send the post request
    const response = await request.post(`${BASE_URL}/booking`, {data: requestPayload})
    const responseBody = await response.json();
    console.log(responseBody);

    // validate status code/response
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    // validate response body
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody).toHaveProperty('booking');
    expect(responseBody.bookingid).toEqual(expect.any(Number));

    // validate booking fields
    const booking = await responseBody.booking;
    expect(booking).toMatchObject(requestPayload)

    // validate booking dates
    expect(booking.bookingdates).toMatchObject({
            checkin: "2023-06-01",
            checkout: "2023-06-10"
        })
})