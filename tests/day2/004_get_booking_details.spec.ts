import test, { expect } from "@playwright/test";

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Get Booking Details by ID - Path param', async({request}) => {
    const bookingId = 1;
    const response = await request.get(`${BASE_URL}/booking/${bookingId}`)
    const responseBody = await response.json()

    console.log('responseBody==>', responseBody);
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')

    expect(responseBody).toHaveProperty('firstname')
    expect(responseBody).toHaveProperty('lastname')
})

test('Get Booking Details by Name - query param', async({request}) => {
    const firstname = 'Jim'
    const lastname = 'Brown'

    const response = await request.get(`${BASE_URL}/booking`,{
        params: {
            firstname,
            lastname
        }
    })

    const responseBody = await response.json()
    console.log(responseBody);

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")

    for(const item of responseBody){
        expect(item).toHaveProperty('bookingid')
        expect(typeof item.bookingid).toBe('number')
        expect(item.bookingid).toBeGreaterThan(0)
    }
})