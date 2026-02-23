import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-xl font-bold text-blue-800">
          MyApp
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          <Link to='/' className="text-gray-700 hover:text-blue-600" >
          Home 
          </Link>
          <a href="#" className="text-gray-700 hover:text-blue-600">About</a>
          <a href="#" className="text-gray-700 hover:text-blue-600">Services</a>
          <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>  
          <Link to='/login' className="text-gray-700 hover:text-blue-600" >
          Login    
          </Link> 
            </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       strokeWidth={2}
                       d="M6 18L18 6M6 6112 12"
                       />
                ) : (
                  <path
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       strokeWidth={2}
                       d="M4 6h16M4 12h16M4 18h16"
                       />
                )}
              </svg>
          
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col space-y-2 px-4 py-3">
          <a href="Home" className="block text-gray-700 hover:text-blue-600">Home</a>
          <a href="About"lassName="block text-gray-700 hover:text-blue-600">About</a>
          <a href="Services" className="block text-gray-700 hover:text-blue-600">Services</a>
          <a href="Contact" className="block text-gray-700 hover:text-blue-600">Contact</a>
          <a href="Login" className="text-gray-700 hover:text-blue-600">Login</a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;