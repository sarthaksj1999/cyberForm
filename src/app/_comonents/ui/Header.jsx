"use client";
import { useContext, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Home, Info, Phone, Menu, X, LogIn } from "lucide-react";
import { AuthContext } from "@/app/context/AuthContext";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [isMenuAnimating, setIsMenuAnimating] = useState(false);

  useEffect(() => {
    console.log(user);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  const handleMenuToggle = () => {
    setIsMenuAnimating(true);
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white border-b p-5 border-[#ffffff00] hover:border-gray-200">
      <nav className="max-w-[1250px] mx-auto w-full flex items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-8">
          <Link
            href="https://staging.ekarigar.com/cyber"
            className="text-[#054742] text-xl font-bold tracking-tight hover:text-[#525252]"
          >
            <img
              src="/icons/companylogo.svg"
              alt="logo"
              className="h-7 mb-[-6px]"
            />
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#054742] hover:text-[#525252] transition-colors hovershadow relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[3px] after:bg-[#054742] hover:after:w-full "
            >
              For Insurers
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 text-[#054742] hover:text-[#525252] transition-colors hovershadow relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[3px] after:bg-[#054742] hover:after:w-full "
            >
              Become a Partner
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-2 text-[#054742] hover:text-[#525252] transition-colors hovershadow relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[3px] after:bg-[#054742] hover:after:w-full "
            >
              About
            </Link>
            <Link
              href=" /"
              className="flex items-center gap-2 text-[#054742] hover:text-[#525252] transition-colors hovershadow relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-[3px] after:bg-[#054742] hover:after:w-full "
            >
              Get Free Report
            </Link>
          </ul>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 text-[#272727] hover:text-[#525252] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#f3f7f7] flex items-center justify-center text-[#272727] font-medium">
                  {user.email[0].toUpperCase()}
                </div>
              </button>

              {isDropdownOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute z-100 right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4"
                >
                  <p className="text-[#272727] text-sm break-words mb-3">
                    Signed in as <br />
                    <span className="font-medium">{user.email}</span>
                  </p>
                  <Link
                    href="/archives"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block w-full text-left py-2 mb-2 text-sm text-[#272727] hover:text-[#525252] rounded-md transition-colors"
                  >
                    Assessment Archive
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full py-2 px-4 bg-[#272727] text-white rounded-md hover:bg-[#525252] transition-colors"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 fill-[#525252] hover:fill-[#054742D6] w-5 h-5 transition-colors"
            >
              <svg
                aria-hidden="true"
                className="w-6 h-6"
                viewBox="0 0 496 512"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M248 104c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96zm0 144c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm0-240C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 448c-49.7 0-95.1-18.3-130.1-48.4 14.9-23 40.4-38.6 69.6-39.5 20.8 6.4 40.6 9.6 60.5 9.6s39.7-3.1 60.5-9.6c29.2 1 54.7 16.5 69.6 39.5-35 30.1-80.4 48.4-130.1 48.4zm162.7-84.1c-24.4-31.4-62.1-51.9-105.1-51.9-10.2 0-26 9.6-57.6 9.6-31.5 0-47.4-9.6-57.6-9.6-42.9 0-80.6 20.5-105.1 51.9C61.9 339.2 48 299.2 48 256c0-110.3 89.7-200 200-200s200 89.7 200 200c0 43.2-13.9 83.2-37.3 115.9z" />
              </svg>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#272727] hover:text-[#525252] transition-colors"
            onClick={handleMenuToggle}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-[#ffffff8a] bg-opacity-50 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`absolute right-0 top-0 h-full w-64 bg-white p-6 shadow-lg transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="absolute top-4 right-4 text-[#272727] hover:text-[#525252] transition-colors"
            onClick={handleMenuToggle}
          >
            <X size={24} />
          </button>

          <div className="mt-12 flex flex-col gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#272727] hover:text-[#525252] transition-colors"
              onClick={handleMenuToggle}
            >
              <Home size={18} />
              Home
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 text-[#272727] hover:text-[#525252] transition-colors"
              onClick={handleMenuToggle}
            >
              <Info size={18} />
              About
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-2 text-[#272727] hover:text-[#525252] transition-colors"
              onClick={handleMenuToggle}
            >
              <Phone size={18} />
              Services
            </Link>

            {!user && (
              <Link
                href="/login"
                className="flex items-center gap-2 text-[#272727] hover:text-[#525252] transition-colors"
                onClick={handleMenuToggle}
              >
                <LogIn size={18} />
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
