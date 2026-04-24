type ProductProps = {
  index: string;
};

export default function Product(ProductProps: ProductProps) {
  return (
    <div className="flex flex-col md:flex-row">
      <div id="image/image-carousel" className="">
        Image
      </div>

      <div id="product-details" className="">
        Product title: {ProductProps.index}
        Price Description Category Quantity selector "Add to Cart" button Optional: Reviews section
      </div>
    </div>
  );
}
