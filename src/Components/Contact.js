import React from "react";

function Contact() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Full-width Google Map */}
      <iframe
        title="Techril Software Solutions Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4869845643267!2d78.46729537495673!3d17.4090439834901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9741e414cbe9%3A0x8b96436a8d7cbe18!2sTECHRIL%20SOFTWARE%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1730723999512!5m2!1sen!2sin"
        width="100%"
        height="280"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full"
      ></iframe>

      {/* Contact Form Section */}
      <div className="relative w-full bg-transparent flex flex-col md:flex-row justify-center items-center px-10 py-20 md:px-20 md:py-28">
        <div className="md:w-1/2 w-full text-center md:text-left mb-12 md:mb-0 px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">
            Get in touch with us &<br /> send us a message today!
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed text-base md:text-lg">
            We appreciate your visit. Feel free to reach out with any questions
            or feedback — we’d love to hear from you!
          </p>

          <p className="font-semibold text-gray-700 mb-2">
            ABC Square, Road No. 3, Hill Fort Street, Hyderabad - 500001, India.
          </p>
          <p className="text-gray-600 mb-1">
            Email: example@email.com | info@email.com
          </p>
          <p className="text-gray-600">Phone: +91 90000 00000</p>
        </div>

        {/* Contact Form */}
        <form className="md:w-1/2 w-full bg-white/85 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12">
          <input
            type="text"
            placeholder="Name"
            className="w-full border border-gray-300 rounded-lg p-4 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex flex-col md:flex-row md:space-x-5">
            <input
              type="email"
              placeholder="Email"
              className="w-full md:w-1/2 border border-gray-300 rounded-lg p-4 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full md:w-1/2 border border-gray-300 rounded-lg p-4 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <textarea
            placeholder="Message"
            rows="5"
            className="w-full border border-gray-300 rounded-lg p-4 mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          {/* Fake CAPTCHA */}
          <div className="flex items-center border border-gray-300 rounded-lg p-4 mb-5 bg-white">
            <input type="checkbox" className="mr-3" />
            <span className="text-gray-600 text-sm">I'm not a robot</span>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-black active:bg-gray-900 text-white font-semibold py-4 rounded-lg transition-all duration-200"
          >
            SEND MESSAGE
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
