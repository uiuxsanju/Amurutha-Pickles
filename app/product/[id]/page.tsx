import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ProductDetail from '@/components/ProductDetail';
import SectionHead from '@/components/SectionHead';
import { BY_ID, PRODUCTS, img } from '@/lib/products';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = BY_ID[id];
  if (!p) return {};
  return {
    title: `${p.name} pickle (${p.telugu}) | Amma Avakaya Amrutham`,
    description: `${p.desc} Homemade, no preservatives. ½ kg and 1 kg. Order on WhatsApp.`,
    openGraph: { images: [img(p.id)] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = BY_ID[id];
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  return (
    <>
      <ProductDetail p={p} />
      <section className="band ivory">
        <div className="wrap">
          <SectionHead title="You may also like" />
          <div className="pgrid">
            {related.map((r) => (
              <ProductCard key={r.id} p={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
