import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TrackPage = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const [trackingId, setTrackingId] = useState(query.get("trackingId") || "");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  const handleTrack = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/invoices/track/${trackingId}`);
      const data = await response.json();
      if (data.success) {
        setOrder(data.invoice);
        setError(null);
      } else {
        setOrder(null);
        setError(data.error || "Order not found");
      }
    } catch (err) {
      setOrder(null);
      setError("Error tracking order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Track Your Order</h1>
        <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
          <div className="mb-4">
            <label htmlFor="trackingId" className="block text-sm font-medium text-gray-700 mb-2">
              Tracking ID
            </label>
            <input
              type="text"
              id="trackingId"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your tracking ID"
            />
          </div>
          <button
            onClick={handleTrack}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Track Order
          </button>
          {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
          {order && (
            <div className="mt-6 bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Invoice ID:</span>
                <span className="font-semibold">{order.razorpayInvoiceId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Product:</span>
                <span className="font-semibold">{order.productTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold">₹{order.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-semibold text-green-600">{order.status.toUpperCase()}</span>
              </div>
              {order.paidAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Paid On:</span>
                  <span className="font-semibold">{new Date(order.paidAt).toLocaleString()}</span>
                </div>
              )}
              {order.shippedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipped On:</span>
                  <span className="font-semibold">{new Date(order.shippedAt).toLocaleString()}</span>
                </div>
              )}
              {order.deliveredAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivered On:</span>
                  <span className="font-semibold">{new Date(order.deliveredAt).toLocaleString()}</span>
                </div>
              )}
            </div>
          )}
          <div className="mt-6 text-center">
            <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrackPage;