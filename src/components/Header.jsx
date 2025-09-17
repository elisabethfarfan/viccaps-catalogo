import React from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

const Header = () => {
  return (
    <header className="w-full bg-gray-900 text-white py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src="/images/logo.png" // 👈 colócalo en public/images
            alt="Logo"
            className="h-16 w-auto"
          />
        </div>

        {/* Frase */}
        <p className="text-center text-sm sm:text-base font-medium mt-2 sm:mt-0 font-roboto text-4xl font-bold">
          ✨  Gorras VIC CAPS <spam> Estilo Propio  -  CATÁLOGO  ✨</spam>
        </p>     

        {/* Redes sociales */}
        <div className="flex space-x-4 mt-2 sm:mt-0 text-lg">
            <a
            href="https://www.tiktok.com/@vic.caps" // Cambia por tu perfil
            target="_blank"
            rel="noopener noretext-gray-700 transition"
          >
            <FaTiktok />
          </a>
          <a
            href="https://www.facebook.com/VicCaps"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-500 transition"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://www.instagram.com/viccaps.aqp/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://wa.me/51999999999" // tu número de WhatsApp
            target="_blank"
            rel="noreferrer"
            className="hover:text-green-500 transition"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
