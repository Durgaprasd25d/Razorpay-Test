import { ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product, onBuyNow }) => {
  const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full max-w-sm mx-auto">
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-full object-contain p-4 bg-white"
        />
        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-semibold">
          {product.category}
        </div>
      </div>
      <div className="flex-1 p-4 flex flex-col">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{truncateText(product.title, 50)}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3 flex-1">{truncateText(product.description, 100)}</p>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium ml-1">{product.rating?.rate || "N/A"}</span>
          </div>
          <span className="text-sm text-gray-500">({product.rating?.count || 0} reviews)</span>
        </div>
        <div className="text-2xl font-bold text-green-600 mb-4">₹{product.price.toFixed(2)}</div>
        <button
          onClick={() => onBuyNow(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingCart className="h-4 w-4" />
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;