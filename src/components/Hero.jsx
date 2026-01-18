import React from "react";
import Nav from "./Nav";
import avatar from "../assets/avatar.png";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <>
      <Nav />

      <motion.div
        id="home"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex justify-between items-center px-9 bg-black py-20 min-h-[95vh]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex flex-col w-[60%] gap-y-6 p-4 text-gray-300"
        >
          <h1 className="text-6xl font-bold">
            Hi, I&apos;m{" "}
            <span className="text-7xl font-semibold text-emerald-400">
              SAHIL YADAV
            </span>
          </h1>

          <div className="flex flex-col gap-y-4">
            <h2 className="text-4xl font-semibold">
              FULL STACK DEVELOPER <span className="text-emerald-400">|</span>
            </h2>

            <p className="text-xl">
              Creating engaging web experiences with modern technologies and
              thoughtful design.
            </p>
          </div>

          <div className="flex gap-x-5 mt-4">
            <button className="bg-emerald-600 hover:bg-emerald-500 text-black font-semibold py-2 px-6 rounded-lg text-lg">
              Contact Me
            </button>

            <button className="border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black font-semibold py-2 px-6 rounded-lg text-lg transition">
              Resume
            </button>
          </div>

          <div className="flex gap-3">
            <a
              href="https://github.com/sahilydvvv"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400 transition"
            >
              <Github size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/sahil-yadav-0452172a1/"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400 transition"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="mailto:sahhillyddvv@gmail.com"
              className="w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400 transition"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="flex justify-center w-[40%]"
        >
          <img
            src={avatar}
            alt="my picture"
            className="w-64 h-[32rem] rounded-xl object-cover"
          />
        </motion.div>
      </motion.div>
    </>
  );
}

export default Hero;
