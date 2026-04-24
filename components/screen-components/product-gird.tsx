import ProductCard from './product-card';

export default function ProductGrid() {
  const arr = [1, 2, 4, 5];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4">
      {arr.map((index) => (
        <div key={index}>
          <ProductCard index={index.toString()} />
        </div>
      ))}
    </div>
  );
}
