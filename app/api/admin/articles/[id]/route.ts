import { NextResponse } from "next/server";
import { normalizeArticleInput } from "@/lib/article-utils";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { ArticleModel } from "@/models/Article";
import { serializeArticle } from "@/lib/serializers";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    await requireAdminSession();
    await connectMongo();
    const { id } = await params;
    const document = await ArticleModel.findById(id).lean();

    if (!document) {
      return NextResponse.json({ message: "Article not found" }, { status: 404 });
    }

    return NextResponse.json({ article: serializeArticle(document) });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to load article" },
      { status: error instanceof Error && error.message === "Unauthorized" ? 401 : 500 }
    );
  }
}

export async function PUT(request: Request, { params }: RouteContext) {
  try {
    await requireAdminSession();
    await connectMongo();
    const { id } = await params;
    const payload = normalizeArticleInput(await request.json());
    const document = await ArticleModel.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    }).lean();

    if (!document) {
      return NextResponse.json({ message: "Article not found" }, { status: 404 });
    }

    return NextResponse.json({ article: serializeArticle(document) });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to update article" },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    await requireAdminSession();
    await connectMongo();
    const { id } = await params;
    await ArticleModel.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to delete article" },
      { status: error instanceof Error && error.message === "Unauthorized" ? 401 : 500 }
    );
  }
}
