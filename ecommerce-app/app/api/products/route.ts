import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/api-product-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limitParam = searchParams.get("limit");
  const allProducts = getAllProducts();

  let products = allProducts;

  if (limitParam !== null) {
    const parsedLimit = Number(limitParam);

    if (!Number.isInteger(parsedLimit) || parsedLimit < 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid 'limit' query parameter. Use a non-negative integer.",
        },
        { status: 400 }
      );
    }

    products = allProducts.slice(0, parsedLimit);
  }

  return NextResponse.json(
    {
      success: true,
      count: products.length,
      data: products,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
