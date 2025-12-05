import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0e1447] text-white py-12 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-20">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">ELEVATOR</h2>
          <p className="text-[#b3b8d4] text-sm leading-relaxed mb-4">
            Elevator Innovations Ltd. is part of a creative engineering network
            that redefines modern transportation. We craft custom elevator
            solutions designed for performance, safety, and elegance.
          </p>
          <p className="text-[#b3b8d4] text-sm leading-relaxed">
            From design to installation and modernization — we lift experiences,
            not just people.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6 text-lg">
            <a href="#" className="hover:text-red-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaPinterestP />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-[#b3b8d4]">
            <li>
              <a href="#" className="hover:text-red-500 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Our Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500 transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Address */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Address</h3>
          <p className="text-[#b3b8d4] text-sm mb-4 leading-relaxed">
            FLORIAN RESEARCH CENTER <br />
            Block 92, Cloudway Path, <br />
            Moonrise District, Avalora City.
          </p>
          <p className="text-sm mb-1">
            <span className="font-semibold">E-mail:</span>
          </p>
          <p className="text-[#b3b8d4] text-sm">
            blueplanet@skyletters.io <br />
            team@unknownsphere.net
          </p>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <form className="space-y-3 bg-white text-black p-4 rounded-md shadow-md">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Message"
              rows="3"
              className="w-full p-2 border border-gray-300 rounded"
            ></textarea>

            <div className="flex items-center gap-2">
              <input type="checkbox" />
              <label className="text-sm text-gray-600">I’m not a robot</label>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 rounded hover:bg-black transition"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center border-t border-gray-700 mt-10 pt-6 text-sm text-[#b3b8d4]">
        © 2025 <span className="text-white font-semibold">ELEVATOR</span>. All
        Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
