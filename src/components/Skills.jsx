import React from "react";
import { Code, Server, Cpu, Wrench } from "lucide-react";
import { motion } from "framer-motion";

function Skills() {
  return (
    <div id="skills" className="bg-black text-gray-300 py-28 px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto mb-20"
      >
        <h1 className="text-4xl font-bold text-white">Skills</h1>
        <p className="text-gray-400 mt-3">
          The technologies and tools I use to design and build modern
          applications.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-16">
        {[
          {
            icon: Code,
            title: "Frontend",
            text: "Building clean, responsive and accessible interfaces with modern frameworks.",
            skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
          },
          {
            icon: Server,
            title: "Backend",
            text: "Designing scalable APIs and backend services with performance in mind.",
            skills: ["Node.js", "Express", "MongoDB"],
          },
          {
            icon: Cpu,
            title: "Programming & Problem Solving",
            text: "Strengthening fundamentals through data structures, algorithms and competitive programming.",
            skills: ["Java", "Python", "DSA"],
          },
          {
            icon: Wrench,
            title: "Tools & Core",
            text: "Professional tooling for development, testing and collaboration.",
            skills: ["Git", "GitHub", "Postman", "VS Code", "REST APIs"],
          },
        ].map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <row.icon className="text-emerald-400" size={28} />
              <h2 className="text-2xl text-white">{row.title}</h2>
            </div>

            <p className="text-gray-400 mb-4 max-w-xl">{row.text}</p>

            <div className="flex flex-wrap gap-3">
              {row.skills.map((s, j) => (
                <span
                  key={j}
                  className="px-4 py-1.5 border border-gray-700 rounded-full text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
