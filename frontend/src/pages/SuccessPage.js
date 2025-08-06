import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SuccessPage = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const paymentId = query.get("razorpay_payment_id");
  const invoiceId = query.get("razorpay_invoice_id");
  const [invoiceData, setInvoiceData] = useState(null);
  const [invoiceStatus, setInvoiceStatus] = useState(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      if (invoiceId) {
        try {
          const response = await fetch(`http://localhost:5000/api/invoices/${invoiceId}`);
          const data = await response.json();
          if (data.success) {
            setInvoiceData(data.invoice);
            setInvoiceStatus(data.invoice.status);
          }
        } catch (error) {
          console.error("Error fetching invoice:", error);
        }
      }
    };
    fetchInvoice();
  }, [invoiceId]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md w-full max-w-md mx-auto">
          <div className="text-center p-6 border-b">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl text-green-600 font-semibold">Payment Successful!</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Thank you for your purchase! Your payment has been processed successfully.
              </p>
              {invoiceData ? (
                <div className="bg-gray-50 p-4 rounded-lg text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Invoice ID:</span>
                    <span className="font-semibold">{invoiceData.invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment ID:</span>
                    <span className="font-semibold">{paymentId}</span>
                  </div>
                  {invoiceData.trackingId && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tracking ID:</span>
                      <span className="font-semibold">{invoiceData.trackingId}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-semibold">₹{invoiceData.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Product:</span>
                    <span className="font-semibold text-right flex-1 ml-2">{invoiceData.productTitle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-green-600">{invoiceStatus?.toUpperCase() || "PAID"}</span>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-lg text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment ID:</span>
                    <span className="font-semibold">{paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Invoice ID:</span>
                    <span className="font-semibold">{invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-green-600">{invoiceStatus?.toUpperCase() || "PAID"}</span>
                  </div>
                </div>
              )}
              <div className="mt-6 flex justify-center gap-4">
                <Link
                  to="/orders"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  View Orders
                </Link>
                <Link
                  to="/track"
                  className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Track Order
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SuccessPage;