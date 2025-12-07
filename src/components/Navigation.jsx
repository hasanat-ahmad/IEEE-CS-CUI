import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                <img src="/src/assets/ieee_cs_cui_logo.jpg"></img>
              </span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-orange-600">
                IEEE CS CUI
              </h1>
              <p className="text-xs text-gray-600 hidden sm:block">
                Advancing Technology for Humanity.
              </p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-700 hover:text-orange-600 transition"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-gray-700 hover:text-orange-600 transition"
            >
              Our Team
            </button>
            <button
              onClick={() => scrollToSection("registration")}
              className="text-gray-700 hover:text-orange-600 transition"
            >
              Registration
            </button>
            <button
              onClick={() => scrollToSection("events")}
              className="text-gray-700 hover:text-orange-600 transition"
            >
              Events
            </button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left py-2 text-gray-700 hover:text-orange-600"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="block w-full text-left py-2 text-gray-700 hover:text-orange-600"
            >
              Our Team
            </button>
            <button
              onClick={() => scrollToSection("registration")}
              className="block w-full text-left py-2 text-gray-700 hover:text-orange-600"
            >
              Registration
            </button>
            <button
              onClick={() => scrollToSection("events")}
              className="block w-full text-left py-2 text-gray-700 hover:text-orange-600"
            >
              Events
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
