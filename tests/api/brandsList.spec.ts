import { test, expect } from '@playwright/test';

test.describe('positive tests for /api/brandsList', () => {

    test('GET returns a list of brands in correct shape and includes Madame brand', async ({ request }) => {
        //get brands list
        const response = await request.get('/api/brandsList');
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.responseCode).toBe(200);

        //check brands array is defined and not empty
        const brands = body.brands;
        expect(brands).toBeDefined();
        expect(brands.length).toBeGreaterThan(0);

        //check that known brand Madame shows up in list
        expect(brands).toContainEqual(
            expect.objectContaining({ brand: 'Madame'})
        );

        //check for correct shape
        const expectedShape = {
            id: expect.any(Number),
            brand: expect.any(String),
        }

        for (const brand of brands) {
            expect(brand).toEqual(expectedShape);
        }
    });
});

test.describe('Negative tests for /api/brandsList', () => {
    
    test('POST returns 405 in body.responseCode', async ({ request }) => {
        //try to post to brands list
        const response = await request.post('/api/brandsList');
        expect(response.status()).toBe(200);
        const body = await response.json();

        //assert for correct 405 status code and message
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('PUT returns 405 in body.responseCode', async ({ request }) => {
        //try to PUT to /api/brandsList
        const response = await request.put('/api/brandsList');
        expect(response.status()).toBe(200);
        const body = await response.json();

        //verify 405 response code and error message
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('DELETE returns 405 in body.responseCode', async ({ request }) => {
        //try to DELETE to /api/brandsList
        const response = await request.delete('/api/brandsList');
        expect(response.status()).toBe(200);
        const body = await response.json();

        //verify 405 response code and error message
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('PATCH returns 405 HTTP status instead of in body.responseCode', async ({ request }) => {
        //try to PATCH to /api/brandsList
        const response = await request.patch('/api/brandsList');
        expect(response.status()).toBe(405);
        const body = await response.json();
        
        //since PATCH is handled differently than the rest
        //it returns detail: 'Method "PATCH" not allowed.'
        expect(body.detail).toBe('Method "PATCH" not allowed.');
    });
});