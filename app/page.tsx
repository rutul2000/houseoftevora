import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
export const dynamic = "force-dynamic";
export default async function Home() {
  const data = getProducts({ limit: 8 });
  return (
    <>
      <section className="bg-gradient-to-b from-champagne/60 to-ivory">
        <div className="max-w-4xl mx-auto px-4 py-16 md:py-28 text-center">
          <img src="/logo.png" alt="House of Tevora" width={2023} height={850} className="mx-auto w-72 md:w-[30rem] h-auto" />
          <div className="mx-auto mt-10 h-px w-24 bg-gold" />
          <h1 className="mt-8 text-3xl md:text-5xl text-burgundy leading-tight">Elegance in Every Thread</h1>
          <p className="mt-4 mx-auto max-w-md text-lg">Discover timeless ethnic wear crafted for the modern woman.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/shop?sort=newest" className="bg-burgundy text-ivory px-7 py-3 tracking-wide transition-colors hover:bg-charcoal">Shop New Collection</Link>
            <Link href="/shop?category=kurtis" className="border border-burgundy text-burgundy px-7 py-3 tracking-wide transition-colors hover:bg-burgundy hover:text-ivory">Explore Kurtis</Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <h2 className="text-3xl mb-8">New Arrivals</h2>
        {data?.length ? <div className="grid grid-cols-2 md:grid-cols-4 gap-6">{data.map(p => <ProductCard key={p.id} p={p} />)}</div> : <p>New pieces are arriving soon.</p>}
      </section>
    </>
  );
}
