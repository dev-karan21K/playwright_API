import test, { expect } from "@playwright/test";
import fs from 'fs';
import { faker } from "@faker-js/faker";
import { DateTime } from 'luxon';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create booking with faker data', async({request}) => {
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    const totalPrice = faker.number.int({min:100, max:500})
    const depositpaid = faker.datatype.boolean()
    const checkinDate = DateTime.now().toFormat('yyyy-MM-dd')
    const checkoutDate = DateTime.now().plus({day:5}).toFormat('yyyy-MM-dd')
    const additionalneeds = "super bowls"

    const requestPayload = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: depositpaid,
        bookingdates: {
            checkin: checkinDate,
            checkout: checkoutDate,
        },
        additionalneeds: additionalneeds
    };

    const response = await request.post(`${BASE_URL}/booking`, {data: requestPayload})
    const responseBody = await response.json()
    console.log(responseBody);

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')

    expect(responseBody).toHaveProperty('bookingid')
    expect(responseBody).toHaveProperty('booking')
    expect(responseBody.bookingid).toEqual(expect.any(Number))

    const booking = await responseBody.booking
    expect(booking).toMatchObject({
        firstname: requestPayload.firstname,
        lastname: requestPayload.lastname,
        totalprice: requestPayload.totalprice,
        depositpaid: requestPayload.depositpaid,
        additionalneeds: requestPayload.additionalneeds,
    })

    expect(booking.bookingdates).toMatchObject({
            checkin: requestPayload.bookingdates.checkin,
            checkout: requestPayload.bookingdates.checkout,
    })
})