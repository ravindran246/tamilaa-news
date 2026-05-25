import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/news";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    articles: await getPublishedArticles()
  });
}
