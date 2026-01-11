import { Plus } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg overflow-hidden group cursor-pointer">
      
      {/* Image section */}
      <div className="relative bg-gray-100 h-72 flex items-center justify-center">
        
        {/* Discount badge */}
        {product.discount && (
          <span className="absolute top-3 right-3 text-xs border px-2 py-1 rounded-full bg-white">
            {product.discount}
          </span>
        )}

        {/* Product image */}
        <img
          src={product.image}
          alt={product.name}
          className="h-48 object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Add button */}
        <button className="absolute bottom-3 right-3 bg-black text-white p-2 opacity-0 group-hover:opacity-100 transition">
          <Plus size={16} />
        </button>
      </div>

      {/* Details */}
      <div className="p-4 space-y-1">
        <p className="text-sm text-gray-500">{product.brand}</p>

        <h3 className="text-sm font-semibold uppercase">
          {product.name}
        </h3>

        <p className="text-xs text-gray-400 uppercase">
          {product.color}
        </p>

        <div className="flex gap-2 items-center">
          <span className="font-semibold">₹{product.price}</span>

          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
