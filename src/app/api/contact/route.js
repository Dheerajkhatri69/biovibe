import { NextResponse } from "next/server";

export async function POST(request) {
    console.log("API Proxy: Received POST request");

    let body;
    try {
        body = await request.json();
        console.log("API Proxy: Parsed JSON body", JSON.stringify(body, null, 2));
    } catch (e) {
        console.error("API Proxy: Failed to parse request JSON", e);
        return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    try {
        console.log("API Proxy: Sending fetch to external API...");
        const res = await fetch("https://www.joinsomi.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
                "Origin": "https://www.joinsomi.com",
                "Referer": "https://www.joinsomi.com/contact-us"
            },
            body: JSON.stringify(body),
        });

        console.log("API Proxy: External API status:", res.status);

        const responseText = await res.text();
        console.log("API Proxy: External API response body:", responseText);

        let data;
        try {
            data = JSON.parse(responseText);
        } catch (parseError) {
            console.warn("API Proxy: External API returned non-JSON:", responseText);
            return NextResponse.json(
                { error: "External API returned invalid JSON", details: responseText.substring(0, 500) },
                { status: 502 }
            );
        }

        if (!res.ok || (data && data.success === false)) {
            console.error("API Proxy: External API returned error", data);
            return NextResponse.json(
                { error: data.message || "External API Error", details: data },
                { status: res.status !== 200 ? res.status : 400 } // Return 400 if it was a logic failure (success: false) even if 200 OK
            );
        }

        return NextResponse.json(data, { status: 200 });
    } catch (error) {
        console.error("API Proxy: Internal connection error:", error);
        return NextResponse.json(
            { error: "Internal Proxy Error", details: error.message },
            { status: 500 }
        );
    }
}
