import { NextResponse } from "next/server";
import {
  getCartItems,
  getCartTotalItems,
  removeCartItemByProductId,
} from "@/lib/api-cart-store";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function parseProductId(rawId: string): number | null {
  const productId = Number(rawId);

  if (!Number.isInteger(productId) || productId <= 0) {
    return null;
  }

  return productId;
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const productId = parseProductId(id);

  if (productId === null) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid cart item id. Use a positive integer.",
      },
      { status: 400 }
    );
  }

  const removedItem = removeCartItemByProductId(productId);

  if (!removedItem) {
    return NextResponse.json(
      {
        success: false,
        error: "Cart item not found.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Cart item deleted successfully.",
      data: {
        removedItem,
        items: getCartItems(),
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
