import test, { expect } from '@playwright/test';
import fs from 'fs';

test.describe('file upload and download', () => {
    let uploadedTextFile = '';

    test('Upload text file', async({request}) => {
        const response = await request.post('https://api.escuelajs.co/api/v1/files/upload', {
            multipart: {
                file: {
                    name: 'Test1.txt',
                    mimeType: 'text/plain',
                    buffer: fs.readFileSync('./uploads/Test1.txt')
                }
            }
        })

        expect(response.status()).toBe(201)

        const responseBody = await response.json()
        expect(responseBody.originalname).toBe('Test1.txt')

        uploadedTextFile = responseBody.filename

        console.log("Uploaded text file", uploadedTextFile);

    })


    test('Download text file', async({request}) => {
        const response = await request.get(`https://api.escuelajs.co/api/v1/files/${uploadedTextFile}`)

        expect(response.status()).toBe(200)
        const fileContent = await response.text()
        expect(fileContent).toContain('Welcome to Playwright with TypeScript')
    })
})