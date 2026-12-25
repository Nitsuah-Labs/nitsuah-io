// tests/api/chat.test.ts
import { GET } from '../../src/api/chat';

test('GET /api/chat returns 200', async () => {
  const response = await GET();
  expect(response.status).toBe(200);
});