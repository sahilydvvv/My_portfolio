import React from "react";
import { motion } from "framer-motion";

function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 z-50 flex justify-between items-center px-10 py-5 w-full bg-black text-white"
    >

      <h1 className="text-2xl font-semibold italic">
        Sahil<span className="text-emerald-400">Yadav</span>
      </h1>

      <div className="flex gap-8 text-gray-300">
        <a href="#home" className="hover:text-emerald-400 transition">HOME</a>
        <a href="#about" className="hover:text-emerald-400 transition">ABOUT</a>
        <a href="#skills" className="hover:text-emerald-400 transition">SKILLS</a>
        <a href="#projects" className="hover:text-emerald-400 transition">PROJECTS</a>
        <a href="#contact" className="hover:text-emerald-400 transition">CONTACT</a>
      </div>

    </motion.nav>
  );
}

export default Nav;
