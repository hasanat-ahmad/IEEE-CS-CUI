import React from "react";
import { Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-orange-500 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-orange-500 font-bold text-2xl">
                <img src="/src/assets/Adobe Express - file.png"></img>
              </span>
            </div>
          </div>

          <div className="text-center mb-4 md:mb-0">
            <p className="font-semibold mb-2">
              This is a student-run website for educational and community
              purposes.
            </p>
            <p className="text-sm">
              Copyright © 2025 IEEE CS CUI. All rights reserved.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm mb-2">IEEE Computer Society</p>
            <p className="text-sm mb-2">COMSATS University</p>
            <p className="text-sm mb-3">Islamabad</p>
            <div className="flex justify-center md:justify-end space-x-4">
              <a
                href="https://www.linkedin.com/company/ieee-cs-cui/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/ieee.cs.cui"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <Instagram size={24} />
              </a>
            </div>
            <p className="text-sm mt-2">@ieee.cs.cui</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
