// Navbar.tsx
import { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { navItems, type NavItem } from "../../data/navbar/navbar-data";
import logo from "../../assets/image/zeptrade-logo.png"

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (index: number) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav className="bg-[#0b0c14] text-white px-4 sm:px-6 shadow-md">
      <div className="flex justify-between items-center h-[80px]   ">
        {/* Logo */}
        <div className=" h-[80px] " >
          <img className="" src={logo} alt="logo" />  
          </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-6 text-sm">
          {navItems.map((item: NavItem, index: number) =>
            item.dropdown ? (
              <li key={index} className="relative group">
                <button className="flex items-center gap-1 hover:text-[#FFBE38]">
                  {item.title}
                  <FaChevronDown className="w-3 h-3" />
                </button>
                <div className="absolute top-full left-0 mt-2 hidden group-hover:block bg-[#1c1f2a] rounded shadow-lg z-20 min-w-[140px]">
                  {item.dropdown.map((dropItem, i) => (
                    <a
                      key={i}
                      href={dropItem.link}
                      className="block px-4 py-2 hover:bg-yellow-400 hover:text-black"
                    >
                      {dropItem.title}
                    </a>
                  ))}
                </div>
              </li>
            ) : (
              <li key={index}>
                <a href={item.link} className="hover:text-[#FFBE38]">
                  {item.title}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Buttons Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button className="bg-yellow-400 text-black px-4 py-1 rounded hover:bg-yellow-300">
            Sign Up
          </button>
          <button className="bg-white text-black px-4 py-1 rounded hover:bg-gray-200">
            Sign In
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 space-y-2">
          {navItems.map((item: NavItem, index: number) => (
            <div key={index}>
              {item.dropdown ? (
                <div>
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="w-full text-left px-3 py-2 flex justify-between items-center bg-[#1c1f2a] rounded"
                  >
                    {item.title}
                    <FaChevronDown
                      className={`transition-transform ${
                        activeDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === index && (
                    <div className="bg-[#2a2d3b] mt-1 rounded">
                      {item.dropdown.map((dropItem, i) => (
                        <a
                          key={i}
                          href={dropItem.link}
                          className="block px-4 py-2 hover:bg-yellow-400 hover:text-black"
                        >
                          {dropItem.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={item.link}
                  className="block px-3 py-2 bg-[#1c1f2a] rounded hover:bg-yellow-400 hover:text-black"
                >
                  {item.title}
                </a>
              )}
            </div>
          ))}

          <div className="flex flex-col gap-2 mt-4">
            <button className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300">
              Sign Up
            </button>
            <button className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
