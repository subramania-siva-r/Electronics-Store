import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/api-product-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawQuery = searchParams.get("q") ?? "";
  const query = rawQuery.trim().toLowerCase();

  if (query.length < 2) {
    return NextResponse.json(
      {
        products: [],
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const products = getAllProducts()
    .filter(
      (product) =>
        product.title.toLowerCase().includes(query) || product.category.toLowerCase().includes(query)
    )
    .map((product) => ({
      id: String(product.id),
      name: product.title,
      price: product.price,
      thumbnail: "",
      category: product.category,
    }));

  return NextResponse.json(
    {
      products,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
