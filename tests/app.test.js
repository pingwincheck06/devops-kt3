const request = require('supertest');
const app = require('../src/app');

describe('KT3 App Endpoints', () => {
  test('GET / должен возвращать строку "Сломанный тест"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Сломанный тест');
  });

  test('GET /health должен возвращать JSON { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
