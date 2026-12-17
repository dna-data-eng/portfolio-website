import { NextResponse } from "next/server";

export const revalidate = 300;

export async function GET() {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    console.error("OPENWEATHER_API_KEY is not configured.");
    return NextResponse.json({ error: "Weather service is temporarily unavailable." }, { status: 503 });
  }

  const city = process.env.WEATHER_CITY || "Cape Coast,GH";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(8000) }
    );

    if (!response.ok) {
      console.error("OpenWeatherMap request failed with status:", response.status);
      return NextResponse.json({ error: "Weather service is temporarily unavailable." }, { status: 502 });
    }

    const weather = await response.json();
    const temp = weather?.main?.temp;
    const description = weather?.weather?.[0]?.description;

    if (typeof temp !== "number" || typeof description !== "string") {
      console.error("OpenWeatherMap returned an unexpected response shape.");
      return NextResponse.json({ error: "Weather data is currently unavailable." }, { status: 502 });
    }

    // This public read endpoint intentionally does not write to Supabase.
    // Avoiding a database write here prevents anonymous visitors from creating
    // unbounded weather_logs rows through repeated GET requests.
    return NextResponse.json({
      success: true,
      data: [{ temp, description, recorded_at: new Date().toISOString() }],
    });
  } catch (error) {
    console.error("Weather route failed:", error);
    return NextResponse.json({ error: "Weather service is temporarily unavailable." }, { status: 503 });
  }
}
