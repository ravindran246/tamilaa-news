import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { BreakingNewsModel } from "@/models/BreakingNews";
import { serializeBreakingNews } from "@/lib/serializers";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: Request, { params }: RouteContext) {
  try {
    await requireAdminSession();
    await connectMongo();
    const { id } = await params;
    const input = (await request.json()) as {
      headline?: string;
      slug?: string;
      active?: boolean;
      order?: number;
    };
    const document = await BreakingNewsModel.findByIdAndUpdate(
      id,
      {
        ...(input.headline !== undefined ? { headline: input.headline.trim() } : {}),
        ...(input.slug !== undefined ? { slug: input.slug.trim() } : {}),
        ...(input.active !== undefined ? { active: input.active } : {}),
        ...(input.order !== undefined ? { order: input.order } : {})
      },
      { new: true, runValidators: true }
    ).lean();

    if (!document) {
      return NextResponse.json({ message: "Breaking news not found" }, { status: 404 });
    }

    return NextResponse.json({ item: serializeBreakingNews(document) });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to update breaking news" },
      { status: 400 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    await requireAdminSession();
    await connectMongo();
    const { id } = await params;
    await BreakingNewsModel.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to delete breaking news" },
      { status: error instanceof Error && error.message === "Unauthorized" ? 401 : 500 }
    );
  }
}
