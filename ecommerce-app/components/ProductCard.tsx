import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700">
      {product.thumbnail ? (
        <div className="mb-3 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={product.thumbnail}
            alt={product.name}
            width={640}
            height={480}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-auto w-full object-cover"
          />
        </div>
      ) : null}

      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{product.description}</p>
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Category: {product.category}</p>
      <p className="mt-3 font-medium">₹{product.price}</p>

      <div className="mt-4 flex items-center gap-2">
        <Link
          href={`/products/${product.id}`}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          View Details
        </Link>
        <AddToCartButton product={{ id: product.id, name: product.name, price: product.price }} />
      </div>
    </article>
  );
}
