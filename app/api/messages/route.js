// app/api/messages/route.js
let messages = [];

export async function GET() {
  return Response.json(messages);
}

export async function POST(req) {
  const body = await req.json();
  const newMessage = {
    id: Date.now(),
    user: body.user || "Anonymous",
    text: body.text,
    createdAt: new Date().toISOString(),
  };
  messages.push(newMessage);
  return Response.json(newMessage);
}
