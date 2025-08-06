import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-4">Email: durgaprasaddalai10@gmail.com</p>
          <p className="text-gray-600 mb-4">Phone: +91 9876543210</p>
          <p className="text-gray-600 mb-4">Address: 123 Test Street, India</p>
          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;