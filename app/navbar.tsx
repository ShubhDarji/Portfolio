"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // optional icon lib

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className=" fixed  top-0 z-50 w-full px-6 sm:px-12 md:px-20 py-4 bg-white  ">
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold text-gray-900 ">
          Portfolio
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
          <li className="hover:text-blue-500 transition cursor-pointer">Projects</li>
          <li className="hover:text-blue-500 transition cursor-pointer">Working On</li>
          <li className="hover:text-blue-500 transition cursor-pointer">Contact</li>
        </ul>

        {/* Hamburger Icon */}
        <button onClick={toggleMenu} className="md:hidden text-gray-700 ">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 space-y-4 bg-white  p-4 rounded-md text-sm font-medium text-gray-700 "
          >
            <li className="hover:text-blue-500 transition cursor-pointer">Projects</li>
            <li className="hover:text-blue-500 transition cursor-pointer">Working On</li>
            <li className="hover:text-blue-500 transition cursor-pointer">Contact</li>
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
