import React from "react";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <div id="contact" className="bg-black text-gray-300 py-24 px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto mb-16"
      >
        <h1 className="text-4xl font-bold text-white">Contact</h1>
        <p className="text-gray-400 mt-3">Want to work together? Let’s talk.</p>
      </motion.div>

      <div className="max-w-6xl mx-auto flex gap-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-1/2"
        >
          <h2 className="text-3xl font-semibold text-white mb-6">
            Let’s build something impactful.
          </h2>

          <p className="text-gray-400 mb-8 max-w-md">
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of your team.
          </p>

          <form className="flex flex-col gap-5 max-w-md">
            <input
              type="text"
              placeholder="Name"
              className="bg-transparent border-b border-gray-700 px-2 py-3 focus:outline-none focus:border-emerald-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border-b border-gray-700 px-2 py-3 focus:outline-none focus:border-emerald-400"
            />
            <textarea
              rows="4"
              placeholder="Message"
              className="bg-transparent border-b border-gray-700 px-2 py-3 focus:outline-none focus:border-emerald-400"
            ></textarea>

            <button
              type="submit"
              className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-3 rounded-lg transition w-fit px-10"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-1/2 flex flex-col justify-center gap-10"
        >
          <div>
            <h3 className="text-xl text-white mb-4">Contact Info</h3>
            <div className="flex items-center gap-4 mb-3">
              <MapPin className="text-emerald-400" />
              <p>Fatehgarh, Uttar Pradesh, India</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-emerald-400" />
              <a
                href="mailto:sahhillyddvv@gmail.com"
                className="hover:text-emerald-400 transition"
              >
                sahhillyddvv@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl text-white mb-4">Follow</h3>
            <div className="flex gap-8">
              <a
                href="https://github.com/sahilydvvv"
                target="_blank"
                rel="noreferrer"
              >
                <Github
                  size={28}
                  className="hover:text-emerald-400 transition"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/sahil-yadav-0452172a1/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin
                  size={28}
                  className="hover:text-emerald-400 transition"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
