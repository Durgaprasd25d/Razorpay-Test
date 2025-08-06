import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const OrdersPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/invoices");
        const data = await response.json();
        if (data.success) {
          setInvoices(data.invoices);
        } else {
          setError("Failed to fetch invoices");
        }
      } catch (err) {
        setError("Error fetching invoices");
      }
    };
    fetchInvoices();
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return <span className="h-4 w-4 rounded-full bg-green-500 inline-block mr-1"></span>;
      case "shipped":
        return <span className="h-4 w-4 rounded-full bg-blue-500 inline-block mr-1"></span>;
      case "delivered":
        return <span className="h-4 w-4 rounded-full bg-purple-500 inline-block mr-1"></span>;
      default:
        return <span className="h-4 w-4 rounded-full bg-gray-500 inline-block mr-1"></span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Orders</h1>
        {error && <p className="text-red-600 text-center">{error}</p>}
        {invoices.length === 0 && !error ? (
          <div className="bg-white rounded-lg shadow-md text-center p-8">
            <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
            <Link to="/" className="inline-block">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                Start Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div
                key={invoice.razorpayInvoiceId}
                className="bg-white rounded-lg shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between p-4"
              >
                <div className="flex-1 mb-4 sm:mb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="font-semibold text-lg">{invoice.productTitle}</h2>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        invoice.status,
                      )}`}
                    >
                      {getStatusIcon(invoice.status)}
                      {invoice.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">Invoice ID: {invoice.razorpayInvoiceId}</p>
                  {invoice.trackingId && <p className="text-gray-600 text-sm">Tracking ID: {invoice.trackingId}</p>}
                  <p className="text-gray-600 text-sm">Amount: ₹{invoice.amount.toFixed(2)}</p>
                  {invoice.paidAt && (
                    <p className="text-gray-500 text-xs">Paid On: {new Date(invoice.paidAt).toLocaleString()}</p>
                  )}
                  {invoice.shippedAt && (
                    <p className="text-gray-500 text-xs">Shipped On: {new Date(invoice.shippedAt).toLocaleString()}</p>
                  )}
                  {invoice.deliveredAt && (
                    <p className="text-gray-500 text-xs">
                      Delivered On: {new Date(invoice.deliveredAt).toLocaleString()}
                    </p>
                  )}
                </div>
                <Link
                  to={`/track?trackingId=${invoice.trackingId}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Track Order
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OrdersPage;