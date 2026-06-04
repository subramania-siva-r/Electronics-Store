import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import { getProductById, getProducts } from "@/lib/products";

export const revalidate = 120;

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  const product = await getProductById(productId);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | Products`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: "article",
      url: `/products/${product.id}`,
      images: product.thumbnail
        ? [
            {
              url: product.thumbnail,
              alt: product.name,
            },
          ]
        : undefined,
    },
  };
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) {
    notFound();
  }

  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl space-y-4 px-6 py-10">
      <Breadcrumb labelMap={{ products: "Products", [id]: product.name }} />
      <h1 className="text-3xl font-bold">Product Details</h1>

      <article className="rounded-lg border border-zinc-300 p-6 dark:border-zinc-700">
        <h2 className="text-2xl font-semibold">{product.name}</h2>
        <p className="mt-2 text-zinc-700 dark:text-zinc-300">{product.description}</p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Category: {product.category}</p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Rating: {product.rating} / 5</p>
        <p className="mt-3 text-lg font-medium">Price: ₹{product.price}</p>
        <p className={`mt-1 ${product.inStock ? "text-green-600" : "text-red-600"}`}>
          {product.inStock ? "In stock" : "Out of stock"}
        </p>
        <AddToCartButton
          className="mt-4"
          product={{ id: product.id, name: product.name, price: product.price }}
        />
      </article>

      <Link href="/" className="inline-block text-blue-600 hover:underline dark:text-blue-400">
        ← Back to Home
      </Link>
    </main>
  );
}
