import Product from '@/components/screen-components/Product';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <div className="p-8">
      <Product index={slug} />
    </div>
  );
}
