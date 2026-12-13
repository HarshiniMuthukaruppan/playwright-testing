const { test, expect } = require('@playwright/test');

test.describe('Posts API', () => {

  test('API01 GET /posts returns a list', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('API02 GET /posts/1 returns the expected fields', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.ok()).toBeTruthy();
    expect(res.headers()['content-type']).toContain('application/json');
    const post = await res.json();
    expect(post).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('API03 POST /posts creates a post', async ({ request }) => {
    const payload = { title: 'sdet demo', body: 'created by Playwright', userId: 1 };
    const res = await request.post('/posts', { data: payload });
    expect(res.status()).toBe(201);
    const created = await res.json();
    expect(created).toMatchObject(payload);
    expect(created.id).toBeDefined();
  });

  test('API04 PUT /posts/1 updates a post', async ({ request }) => {
    const payload = { id: 1, title: 'updated', body: 'updated body', userId: 1 };
    const res = await request.put('/posts/1', { data: payload });
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(payload);
  });

  test('API05 DELETE /posts/1 succeeds', async ({ request }) => {
    const res = await request.delete('/posts/1');
    expect(res.status()).toBe(200);
  });

  test('API06 GET a post that does not exist returns 404', async ({ request }) => {
    const res = await request.get('/posts/999999');
    expect(res.status()).toBe(404);
  });

  test('API07 GET /posts?userId=1 returns only that user', async ({ request }) => {
    const res = await request.get('/posts', { params: { userId: 1 } });
    expect(res.status()).toBe(200);
    const posts = await res.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const p of posts) {
      expect(p.userId).toBe(1);
    }
  });

});