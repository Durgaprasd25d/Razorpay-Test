import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white py-4 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold flex items-center gap-2">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h18M3 3v18M3 3l18 18" />
            </Link>
            <span>E-Commerce</span>
          </div>
          <div className="flex space-x-4">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link to="/orders" className="hover:text-blue-400 transition-colors">Orders</Link>
            <Link to="/track" className="hover:text-blue-400 transition-colors">Track</Link>
            <Link to="/terms" className="hover:text-blue-400 transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy</Link>
            <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>
    );
};

export default Navbar;