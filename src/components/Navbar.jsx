import { Search, Heart, User, ShoppingCart } from "lucide-react";

function Navbar() {
  const menuItems = [
    "New Arrivals",
    "Footwear",
    "Apparel",
    "Accessories",
    "Brands",
    "Blogs",
    "Sale",
  ];

  return (
    <nav className="fixed top-0 z-50 w-full
    font-oswald uppercase text-white

    bg-gray-900/30
    backdrop-blur-2xl
    backdrop-saturate-150

    border-b border-white/10
    shadow-xl">
      
      {/* TOP BAR */}
      <div className="relative flex items-center justify-center bg-gray-500 py-4">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-[3px]  text-xl font-bold tracking-[3px]
  selection:bg-red-500
  selection:text-white">
          SUPERKICKS
        </h1>

        {/* Icons */}
        <div className="absolute right-8 flex items-center gap-5  text-xl font-bold tracking-[3px]
  selection:bg-red-500
  selection:text-white">
          <Search className="h-5 w-5 cursor-pointer" />
          <Heart className="h-5 w-5 cursor-pointer" />
          <User className="h-5 w-5 cursor-pointer" />
          <ShoppingCart className="h-5 w-5 cursor-pointer" />
        </div>
      </div>

      {/* MENU BAR */}
      <div className="bg-gray-500 py-3">
        <ul className="flex justify-center gap-20 text-sm tracking-widest font-oswald  font-bold  text-xl font-bold tracking-[3px]
  selection:bg-red-500
  selection:text-white ">
          {menuItems.map((item) => (
            <li
              key={item}
              className="relative group cursor-pointer"
            >
              {/* Text */}
              <span
                className={`transition-colors ${
                  item === "Sale" ? "text-red-500" : "text-white"
                }`}
              >
                {item}
              </span>

              {/* Red underline */}
              <span
                className="
                  absolute left-1/2 -bottom-2
                  h-[3px] w-0
                  bg-red-500
                  transition-all duration-300
                  group-hover:w-10
                  -translate-x-1/2
                "
              />
            </li>
          ))}
        </ul>
      </div>

    </nav>
  );
}

export default Navbar;
