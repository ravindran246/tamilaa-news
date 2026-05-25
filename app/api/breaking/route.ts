import { NextResponse } from "next/server";
import { getActiveBreakingNews } from "@/lib/news";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    items: await getActiveBreakingNews()
  });
}
