import Image from 'next/image';
import Navbar from '../components/screen-components/navbar';
import ProductGrid from '../components/screen-components/product-gird';

export default function Home() {
  return (
    <div className="flex p-8">
      <ProductGrid />
    </div>
  );
}
