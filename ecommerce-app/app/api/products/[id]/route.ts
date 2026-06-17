import { NextResponse } from "next/server";
import { getProductById, updateProductById } from "@/lib/api-product-store";

type RouteContext = {
  params: Promise<{ id: string }>;
};

type UpdatePayload = {
  title?: unknown;
  category?: unknown;
  price?: unknown;
  inStock?: unknown;
};

function parseProductId(rawId: string): number | null {
  const productId = Number(rawId);
  if (!Number.isInteger(productId) || productId <= 0) {
    return null;
  }

  return productId;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const productId = parseProductId(id);

  if (productId === null) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid product id. Use a positive integer.",
      },
      { status: 400 }
    );
  }

  const product = getProductById(productId);

  if (!product) {
    return NextResponse.json(
      {
        success: false,
        error: "Product not found.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      data: product,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const productId = parseProductId(id);

  if (productId === null) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid product id. Use a positive integer.",
      },
      { status: 400 }
    );
  }

  const existingProduct = getProductById(productId);

  if (!existingProduct) {
    return NextResponse.json(
      {
        success: false,
        error: "Product not found.",
      },
      { status: 404 }
    );
  }

  let payload: UpdatePayload;

  try {
    payload = (await request.json()) as UpdatePayload;
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON body.",
      },
      { status: 400 }
    );
  }

  const updates: Partial<{
    title: string;
    category: string;
    price: number;
    inStock: boolean;
  }> = {};

  if (payload.title !== undefined) {
    if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "'title' must be a non-empty string.",
        },
        { status: 400 }
      );
    }

    updates.title = payload.title.trim();
  }

  if (payload.category !== undefined) {
    if (typeof payload.category !== "string" || payload.category.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "'category' must be a non-empty string.",
        },
        { status: 400 }
      );
    }

    updates.category = payload.category.trim();
  }

  if (payload.price !== undefined) {
    if (typeof payload.price !== "number" || Number.isNaN(payload.price) || payload.price < 0) {
      return NextResponse.json(
        {
          success: false,
          error: "'price' must be a non-negative number.",
        },
        { status: 400 }
      );
    }

    updates.price = payload.price;
  }

  if (payload.inStock !== undefined) {
    if (typeof payload.inStock !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          error: "'inStock' must be a boolean.",
        },
        { status: 400 }
      );
    }

    updates.inStock = payload.inStock;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      {
        success: false,
        error: "Provide at least one field to update: title, category, price, inStock.",
      },
      { status: 400 }
    );
  }

  const updatedProduct = updateProductById(productId, updates);

  return NextResponse.json(
    {
      success: true,
      message: "Product updated successfully.",
      data: updatedProduct,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
