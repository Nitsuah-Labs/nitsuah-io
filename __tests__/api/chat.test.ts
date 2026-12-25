/** @jest-environment node */
import { GET } from "../../src/app/api/chat/route.server";

describe("GET /api/chat", () => {
  const previous = process.env.BB_MCP_API_KEY;
  beforeAll(() => {
    process.env.BB_MCP_API_KEY = "test-key";
  });
  afterAll(() => {
    if (previous === undefined) delete process.env.BB_MCP_API_KEY;
    else process.env.BB_MCP_API_KEY = previous;
  });

  it("rejects a request without the key", async () => {
    const response = await GET(new Request("http://localhost/api/chat"));
    expect(response.status).toBe(401);
  });

  it("returns 200 with the key", async () => {
    const response = await GET(
      new Request("http://localhost/api/chat", {
        headers: { "x-api-key": "test-key" },
      }),
    );
    expect(response.status).toBe(200);
  });
});
