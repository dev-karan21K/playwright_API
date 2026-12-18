import test, { expect } from "@playwright/test";
import fs from 'fs';

const BASE_URL = "https://restful-booker.herokuapp.com";

function readJson(filePath:string){
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

test('Update Booking - Create, Get and Update a Booking Record', async({request}) => {
    // step1 :Create a new booking using POST request
    // const createBookingData = readJson('./test_data/post_request_body.json')
    // const createResponse = await request.post(`${BASE_URL}/booking`, {data: createBookingData })

    // expect(createResponse).toBe(200)
    // expect(createResponse.statusText()).toBe('OK')

    // const createdBooking = await createResponse.json()
    // const bookingId = createdBooking.bookingid

    // step 2: Get the created booking usinf GET method
    const getResponse = await request.get(`${BASE_URL}/booking/${200}`)
    const bookingDetails = await getResponse.json()

    expect(getResponse.status()).toBe(200)
    expect(getResponse.statusText()).toBe('OK')

    console.log('booking details before update==>', bookingDetails);

    // Create token - this is request for put/patch/delete request
    const tokenData = readJson('./test_data/token_request_body.json')
    const tokenResponse = await request.post(`${BASE_URL}/auth`, {data: tokenData})

    expect(tokenResponse.status()).toBe(200)
    expect(tokenResponse.statusText()).toBe('OK')

    const tokenJson = await tokenResponse.json()
    const token = tokenJson.token
    console.log("Token generated:", token);

    // step 3: Partial update the booking using PATCH request with token in headers
    const partial_updateData = readJson('./test_data/patch_request_body.json')
    const updateResponse = await request.patch(`${BASE_URL}/booking/${200}`, {
        headers: {"Content-Type": "application/json", "Cookie": `token=${token}`}, 
        data: partial_updateData
    })
    const partial_updateBooking = await updateResponse.json()
    console.log('update response==>', partial_updateBooking);

    expect(updateResponse.status()).toBe(200)
    expect(updateResponse.statusText()).toBe('OK')

    // step 4: full update the booking using PUT request with token in headers
    const full_updateData = readJson('./test_data/put_request_body.json')
    const full_updateResponse = await request.put(`${BASE_URL}/booking/${200}`, {
        headers: {"Content-Type": "application/json", "Cookie": `token=${token}`}, 
        data: full_updateData
    })
    const full_updateBooking = await full_updateResponse.json()
    console.log('full update response==>', full_updateBooking);

    expect(full_updateResponse.status()).toBe(200)
    expect(full_updateResponse.statusText()).toBe('OK')

    // step 5: delete booking
    const deleteResponse = await request.delete(`${BASE_URL}/booking/${200}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${token}`
        }
    })
    console.log('Booking is deleted');
})