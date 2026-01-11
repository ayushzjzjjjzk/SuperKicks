import { Search, Heart, User, ShoppingCart } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { label: "New Arrivals", path: "/" },
    { label: "Footwear", path: "/footwear" },
    { label: "Apparel", path: "/apparel" },
    { label: "Sale", path: "/sale" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-gray-900/30 backdrop-blur-2xl border-b border-white/10">
      
      {/* TOP BAR */}
      <div className="relative flex items-center justify-center bg-gray-500 py-4">
        <Link
          to="/"
          className="text-xl font-bold tracking-[3px] text-white"
        >
          SUPERKICKS
        </Link>

        <div className="absolute right-8 flex gap-5 text-white">
          <Search onClick={() => navigate("/search")} className="cursor-pointer" />
          <Heart onClick={() => navigate("/wishlist")} className="cursor-pointer" />
          <User onClick={() => navigate("/login")} className="cursor-pointer" />
          <ShoppingCart onClick={() => navigate("/cart")} className="cursor-pointer" />
        </div>
      </div>

      {/* MENU BAR */}
      <div className="bg-gray-500 py-3">
        <ul className="flex justify-center gap-20 uppercase">
          {menuItems.map((item) => (
            <li key={item.label} className="relative group">
              <Link
                to={item.path}
                className={`${
                  location.pathname === item.path
                    ? "text-red-500"
                    : "text-white"
                }`}
              >
                {item.label}
              </Link>

              <span className="absolute left-1/2 -bottom-2 h-[3px] w-0 bg-red-500 transition-all group-hover:w-10 -translate-x-1/2" />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
