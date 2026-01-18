import React from "react";
import { motion } from "framer-motion";

function Projects() {
  return (
    <div id="projects" className="bg-black text-gray-300 py-28 px-10">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h1 className="text-4xl font-bold text-white">Projects</h1>
        <p className="text-gray-400 mt-3">Selected work showcasing my full stack experience.</p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-12">

        {[
          {
            title: "Smart Task Manager",
            desc: "A full stack productivity platform with authentication, analytics and role-based access.",
            tech: ["React","Node.js","MongoDB","JWT","REST API"],
            img: "https://images.unsplash.com/photo-1553877522-43269d4ea984"
          },
          {
            title: "Real-Time Chat App",
            desc: "A real-time messaging application with private rooms, authentication and socket communication.",
            tech: ["React","Node.js","Socket.io","MongoDB"],
            img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
          },
          {
            title: "AI Resume & Study Planner",
            desc: "An AI-powered tool that generates resumes and personalized study plans using intelligent prompts.",
            tech: ["React","Node.js","OpenAI API","MongoDB"],
            img: "https://plus.unsplash.com/premium_photo-1680700308566-543a60569017?q=80&w=735&auto=format&fit=crop"
          }
        ].map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.7 }}
            className="bg-gray-900 rounded-3xl overflow-hidden hover:-translate-y-2 transition"
          >
            <img src={p.img} className="w-full h-56 object-cover" />

            <div className="p-9">
              <h2 className="text-2xl font-semibold text-white mb-3">{p.title}</h2>
              <p className="text-gray-400 mb-6">{p.desc}</p>

              <div className="flex flex-wrap gap-3 mb-7">
                {p.tech.map((t, j) => (
                  <span key={j} className="px-4 py-1.5 bg-black rounded-full text-sm">{t}</span>
                ))}
              </div>

              <div className="flex gap-8">
                <a href="#" className="text-emerald-400">GitHub →</a>
                <a href="#" className="text-emerald-400">Live Demo →</a>
              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
}

export default Projects;
