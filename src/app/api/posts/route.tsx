import { NextResponse } from "next/server";
import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export async function GET() {
  try {
    const entries = await client.getEntries({
      content_type: "blogPost",
      order: ["-sys.createdAt"],
    });
    return NextResponse.json(entries.items);
  } catch (err) {
    console.error("Error fetching posts:", err);
    return NextResponse.json(
      { error: "Failed to load posts" },
      { status: 500 }
    );
  }
}
