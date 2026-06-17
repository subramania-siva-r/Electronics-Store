import { NextResponse } from "next/server";
import { getCartItems, getCartTotalItems, upsertCartItem } from "@/lib/api-cart-store";

type CartPayload = {
  productId?: unknown;
  quantity?: unknown;
};

export async function GET() {
  const items = getCartItems();

  return NextResponse.json(
    {
      success: true,
      count: items.length,
      data: {
        items,
        totalItems: getCartTotalItems(),
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let payload: CartPayload;

  try {
    payload = (await request.json()) as CartPayload;
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON body.",
      },
      { status: 400 }
    );
  }

  const { productId, quantity } = payload;

  if (productId === undefined || quantity === undefined) {
    return NextResponse.json(
      {
        success: false,
        error: "Both 'productId' and 'quantity' are required.",
      },
      { status: 400 }
    );
  }

  if (!Number.isInteger(productId) || (productId as number) <= 0) {
    return NextResponse.json(
      {
        success: false,
        error: "'productId' must be a positive integer.",
      },
      { status: 400 }
    );
  }

  if (!Number.isInteger(quantity) || (quantity as number) <= 0) {
    return NextResponse.json(
      {
        success: false,
        error: "'quantity' must be a positive integer.",
      },
      { status: 400 }
    );
  }

  const safeProductId = productId as number;
  const safeQuantity = quantity as number;
  const items = upsertCartItem(safeProductId, safeQuantity);

  return NextResponse.json(
    {
      success: true,
      message: "Item added to cart.",
      data: {
        items,
        totalItems: getCartTotalItems(),
      },
    },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
