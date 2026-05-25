import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { BreakingNewsModel } from "@/models/BreakingNews";
import { serializeBreakingNews } from "@/lib/serializers";

export async function GET() {
  try {
    await requireAdminSession();
    await connectMongo();
    const documents = await BreakingNewsModel.find({}).sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ items: documents.map(serializeBreakingNews) });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to load breaking news" },
      { status: error instanceof Error && error.message === "Unauthorized" ? 401 : 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    await connectMongo();
    const input = (await request.json()) as {
      headline?: string;
      slug?: string;
      active?: boolean;
      order?: number;
    };

    if (!input.headline) {
      return NextResponse.json({ message: "Headline is required" }, { status: 400 });
    }

    const document = await BreakingNewsModel.create({
      headline: input.headline.trim(),
      slug: input.slug?.trim(),
      active: input.active ?? true,
      order: input.order ?? 0
    });

    return NextResponse.json({ item: serializeBreakingNews(document.toObject()) }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to create breaking news" },
      { status: 400 }
    );
  }
}
