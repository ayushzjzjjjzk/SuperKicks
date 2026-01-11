import ProductGrid from "../components/ProductGrid";
import footwearProducts from "../data/footwearProducts";

const Footwear = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-10">
      <h1 className="text-4xl font-bold uppercase mb-6  flex justify-center font-oswald ">
        Footwear
      </h1>

      <ProductGrid products={footwearProducts} />
    </div>
  );
};

export default Footwear;
