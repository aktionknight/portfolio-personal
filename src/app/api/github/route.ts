import { NextResponse } from "next/server";

const GITHUB_USERNAME = "aktionknight";
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`;

export async function GET() {
  try {
    const res = await fetch(API_URL, {
      next: { revalidate: 3600 }, // cache for 1 hour
    });

    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("GitHub contributions fetch failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 500 }
    );
  }
}
