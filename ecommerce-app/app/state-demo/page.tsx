import CartDemo from "@/app/state-demo/cart-demo";
import TipCalculator from "@/app/state-demo/tip-calculator";

export default function StateDemoPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-6 py-10">
      <section className="rounded-xl border border-zinc-300 p-6 dark:border-zinc-700">
        <h1 className="text-2xl font-bold">State Management Demo</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Server-rendered page hosting a client-side cart powered by Zustand + TanStack Query.
        </p>
      </section>

      <CartDemo />

      <TipCalculator />
    </main>
  );
}
