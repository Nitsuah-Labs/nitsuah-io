import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== process.env.BB_MCP_API_KEY) {
    return new NextResponse(null, { status: 401 });
  }

  const headers = new Headers();
  headers.set("Content-Type", "text/event-stream");
  headers.set("Cache-Control", "no-cache");
  headers.set("Connection", "keep-alive");

  const mockData = "data: Hello from mock API\n\n";
  return new Response(mockData, { headers, status: 200 });
}

export async function POST(request: Request) {
  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== process.env.BB_MCP_API_KEY) {
    return new NextResponse(null, { status: 401 });
  }

  const bbMcpResponse = await fetch("https://bb-mcp.example.com/api/chat", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: request.body,
  });

  const headers = new Headers();
  headers.set("Content-Type", "text/event-stream");
  headers.set("Cache-Control", "no-cache");
  headers.set("Connection", "keep-alive");

  return new Response(bbMcpResponse.body, { headers, status: 200 });
}
