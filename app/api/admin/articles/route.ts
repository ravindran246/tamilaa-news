import { NextResponse } from "next/server";
import { normalizeArticleInput } from "@/lib/article-utils";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { ArticleModel } from "@/models/Article";
import { serializeArticle } from "@/lib/serializers";

export async function GET() {
  try {
    await requireAdminSession();
    await connectMongo();
    const documents = await ArticleModel.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ articles: documents.map(serializeArticle) });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to load articles" },
      { status: error instanceof Error && error.message === "Unauthorized" ? 401 : 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    await connectMongo();
    const payload = normalizeArticleInput(await request.json());
    const document = await new ArticleModel(payload).save();
    return NextResponse.json({ article: serializeArticle(document.toObject()) }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create article";
    return NextResponse.json({ message }, { status: message.includes("duplicate") ? 409 : 400 });
  }
}
