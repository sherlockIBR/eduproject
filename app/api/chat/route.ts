


export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    return new Response(
      JSON.stringify({
        reply: "AI работает 🚀. Ты написал: " + message,
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ reply: "Ошибка сервера" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}