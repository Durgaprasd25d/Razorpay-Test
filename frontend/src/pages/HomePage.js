import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CheckoutModal from "../components/CheckoutModal";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const data = await response.json();
        if (data.success) {
          setProducts(data.products);
        } else {
          setError("Failed to fetch products");
        }
      } catch (err) {
        setError("Error fetching products");
      }
    };
    fetchProducts();
  }, []);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Exclusive Product</h1>
        {error && <p className="text-red-600 text-center">{error}</p>}
        {products.length === 0 && !error && (
          <p className="text-gray-600 text-center">Loading product...</p>
        )}
        <div className="flex justify-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onBuyNow={handleBuyNow} />
          ))}
        </div>
      </main>
      {isModalOpen && (
        <CheckoutModal product={selectedProduct} onClose={() => setIsModalOpen(false)} />
      )}
      <Footer />
    </div>
  );
};

export default HomePage;