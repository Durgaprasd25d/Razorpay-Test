import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">1. Data Collection</h2>
          <p className="text-gray-600 mb-4">
            We collect your name, email, and phone number during checkout to process payments via Razorpay.
          </p>
          <h2 className="text-xl font-semibold mb-4">2. Data Usage</h2>
          <p className="text-gray-600 mb-4">
            Your data is used solely for order processing and will not be shared except as required by law.
          </p>
          <h2 className="text-xl font-semibold mb-4">3. Contact</h2>
          <p className="text-gray-600 mb-4">
            For privacy concerns, email us at durgaprasaddalai10@gmail.com.
          </p>
          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;