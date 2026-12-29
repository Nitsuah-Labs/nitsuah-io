// The chat runs as a Cloudflare Pages Function (functions/api/chat.ts). Server
// builds (`next start`) have no model binding, so they report it unavailable.
export function GET() {
  return Response.json({ available: false });
}
