import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { cloudinaryLoader, isCloudinaryUrl } from "@/lib/cloudinary-loader";
import type { Product } from "@/lib/products";

type ProductGalleryProps = {
  products: Product[];
};

export default function ProductGallery({ products }: ProductGalleryProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <article
          key={product.id}
          className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
        >
          {product.thumbnail ? (
            <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={product.thumbnail}
                alt={product.name}
                fill
                loader={isCloudinaryUrl(product.thumbnail) ? cloudinaryLoader : undefined}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover"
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
      ))}
    </div>
  );
}
