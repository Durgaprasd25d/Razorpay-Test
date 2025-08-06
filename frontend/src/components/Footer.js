import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-sm">
              We are a trusted e-commerce platform offering quality products at affordable prices, like our exclusive 1 INR Test Product.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-sm hover:underline">Terms and Conditions</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm hover:underline">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:underline">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-sm">Email: durgaprasaddalai10@gmail.com</p>
            <p className="text-sm">Phone: +91 9876543210</p>
            <p className="text-sm">Address: 123 Test Street, India</p>
          </div>
        </div>
        <div className="mt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} E-Commerce. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;