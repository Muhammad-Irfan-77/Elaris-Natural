import { NextResponse } from "next/server";
import { submitProductReview } from "@/lib/woocommerce";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      slug?: string;
      author?: string;
      rating?: number;
      title?: string;
      comment?: string;
    };

    if (!body.slug || !body.author || !body.comment) {
      return NextResponse.json(
        { success: false, message: "Name and review comment are required." },
        { status: 400 }
      );
    }

    const result = await submitProductReview(body.slug, {
      author: body.author.trim(),
      rating: Math.min(5, Math.max(1, Number(body.rating || 5))),
      title: (body.title || "Customer Review").trim(),
      comment: body.comment.trim(),
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to submit review.",
      },
      { status: 500 }
    );
  }
}
