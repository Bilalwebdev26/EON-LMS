import React from "react";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#284737] text-white pt-14 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {/* --- Brand + About --- */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Healing Minds</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Empowering individuals, couples, and families through mindful therapy
            and compassionate guidance. Your journey toward healing starts here.
          </p>
        </div>

        {/* --- Quick Links --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>
              <Link to="/" className="hover:text-green-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/therapies" className="hover:text-green-300 transition">
                Our Therapies
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-green-300 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-300 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* --- Contact Info --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get In Touch</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} /> +92 300 1234567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> support@healingminds.com
            </li>
          </ul>

          {/* --- Social Links --- */}
          <div className="flex gap-4 mt-5">
            <a
              href="#"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* --- Divider --- */}
      <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Healing Minds. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
