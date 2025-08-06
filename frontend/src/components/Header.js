import { Link } from "react-router-dom"
import { Home, Package, ShoppingBag } from "lucide-react"

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Home className="h-6 w-6" />
          Razorpay Demo Store
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/orders" className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <ShoppingBag className="h-5 w-5" />
            My Orders
          </Link>
          <Link to="/track" className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
            <Package className="h-5 w-5" />
            Track Order
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
