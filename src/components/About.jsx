import React from "react";
import avatar from "../assets/avatar.png";
import { motion } from "framer-motion";

function About() {
  return (
    <div id="about" className="bg-black text-gray-300 py-32 px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-bold text-white mb-12">About</h1>

          <p className="text-xl mb-8 leading-relaxed">
            I am a{" "}
            <span className="text-white font-semibold">
              passionate full stack developer
            </span>{" "}
            with a strong interest in building modern web applications and
            solving real-world problems through code. I enjoy understanding how
            systems work end-to-end and continuously improving my skills.
          </p>

          <p className="text-gray-400 mb-14 leading-relaxed">
            I primarily work with{" "}
            <span className="text-white">
              React, Node.js, and the MERN stack
            </span>
            , focusing on clean, scalable code while keeping user experience in
            mind. Alongside development, I actively practice problem-solving and
            strengthen my core computer science fundamentals.
          </p>

          <div className="space-y-4 text-lg">
            <p>→ Innovative</p>
            <p>→ Problem Solver</p>
            <p>→ Quick Learner</p>
            <p>→ Design Oriented</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="bg-yellow-400 rounded-3xl p-6 flex justify-center"
        >
          <img
            src={avatar}
            alt="Sahil Yadav"
            className="w-80 h-80 object-cover rounded-2xl"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default About;
