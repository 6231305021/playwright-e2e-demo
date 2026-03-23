const { test, expect } = require('@playwright/test');

test('should login API successfully', async ({ request }) => {
  const res = await request.post('https://reqres.in/api/login', {
   headers: {
    'Content-Type': 'application/json'
  },
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }
  });

  expect(res.ok()).toBeTruthy();

  const body = await res.json();
  expect(body.token).toBeTruthy();
});