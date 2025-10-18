import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../../../assets/women.png"; // ← replace with your own image

const AboutUs = () => {
  return (
    <div className="bg-[#325343] min-h-screen text-white font-poppins px-4 sm:px-8 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-semibold mb-4">
            About <span className="text-green-200">Us</span>
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-base sm:text-lg">
            At <span className="font-semibold text-white">Healing Minds</span>, we believe therapy is not just a treatment — it’s a journey of growth, connection, and self-discovery.
          </p>
        </motion.div>

        {/* Image + Text Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={aboutImg}
              alt="About Therapy"
              className="rounded-3xl shadow-2xl object-cover w-full h-[380px]"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-gray-100"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Our Mission
            </h2>
            <p className="text-gray-200 leading-relaxed">
              We’re dedicated to creating a safe, compassionate space where individuals and couples can explore their emotions, understand themselves, and build stronger relationships.
            </p>

            <p className="text-gray-200 leading-relaxed">
              With a team of certified therapists, we combine science-backed methods with empathy-driven care. Whether it’s stress, anxiety, or relationship struggles — we walk this healing path with you.
            </p>

            <div className="mt-6">
              <button className="px-6 py-3 rounded-full bg-gradient-to-r from-green-600 to-green-700 text-white font-medium hover:from-green-700 hover:to-green-800 transition-all duration-300">
                Learn More About Our Therapists
              </button>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24"
        >
          <h2 className="text-3xl font-semibold text-center mb-10">
            Our Core Values
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Empathy & Understanding",
                desc: "We listen deeply to every story, ensuring each client feels seen, heard, and valued.",
              },
              {
                title: "Professional Excellence",
                desc: "Our therapists are trained, certified, and passionate about guiding clients through meaningful growth.",
              },
              {
                title: "Holistic Approach",
                desc: "We blend emotional, mental, and behavioral perspectives to create true inner balance.",
              },
            ].map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.2 }}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-green-200 mb-2">
                  {val.title}
                </h3>
                <p className="text-gray-200 text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
