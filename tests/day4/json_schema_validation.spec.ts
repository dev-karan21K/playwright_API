import test, { expect, request } from '@playwright/test'
import Ajv from 'ajv'

test('Schema validation', async({request}) => {
    // step 1: send request and get response
    const response = await request.get('https://mocktarget.apigee.net/json')
    const responseBody = await response.json()
    console.log(responseBody);

    // step 2: define the schema
    const schema = {
        "type": "object",
        "properties": {
            "firstName": {
                "type": "string"
            },
            "lastName": {
                "type": "string"
            },
            "city": {
                "type": "string"
            },
            "state": {
                "type": "string"
            }
        },
        "required": [
            "firstName",
            "lastName",
            "city",
            "state"
        ]
    }

    // step 3: check response against schema
    const ajv = new Ajv()
    const validate = ajv.compile(schema) // returns a validator function

    const isValid = validate(responseBody)
    
    expect(isValid).toBeTruthy()
})

test('Schema validation 2', async({request}) => {
    // step 1: send request and get response
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    const responseBody = await response.json()
    console.log(responseBody);

    // step 2: define the schema
    const schema = {
        "type": "object",
        "properties": {
            "userId": {
                "type": "number"
            },
            "id": {
                "type": "number"
            },
            "title": {
                "type": "string"
            },
            "body": {
                "type": "string"
            }
        },
        "required": [
            "userId",
            "id",
            "title",
            "body"
        ]
    }

    // step 3: check response against schema
    const ajv = new Ajv()
    const validate = ajv.compile(schema) // returns a validator function

    const isValid = validate(responseBody)
    
    expect(isValid).toBeTruthy()
})
