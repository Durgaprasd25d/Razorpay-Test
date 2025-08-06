import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms and Conditions</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">1. Introduction</h2>
          <p className="text-gray-600 mb-4">
            Welcome to our e-commerce platform. By using our website, you agree to these Terms and Conditions.
          </p>
          <h2 className="text-xl font-semibold mb-4">2. Purchases</h2>
          <p className="text-gray-600 mb-4">
            All purchases, including our 1 INR Test Product, are processed securely via Razorpay. Payments are final, subject to our refund policy.
          </p>
          <h2 className="text-xl font-semibold mb-4">3. Refunds</h2>
          <p className="text-gray-600 mb-4">
            Refunds are processed as per Razorpay’s policies. Contact us at durgaprasaddalai10@gmail.com for assistance.
          </p>
          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsPage;