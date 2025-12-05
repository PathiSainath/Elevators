import React from "react";
import about from "../Assets/about.jpg";

const About = () => {
  return (
    <div>
      {/* 🔹 Top Banner Section */}
      <section className="relative flex items-center justify-center h-[160px] sm:h-[200px] md:h-[230px] bg-gradient-to-br from-black via-gray-600 to-gray-300">
        <div className="text-center text-white px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-md">
            About Elevators
          </h1>
          <p className="text-sm sm:text-base md:text-lg opacity-90">
            Home <span className="mx-2">|</span> About Us
          </p>
        </div>
      </section>

      {/* 🔹 About Content Section */}
      <section className="bg-gray-50 py-14 px-5 sm:px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Text */}
          <div>
            <h4 className="text-sm font-semibold text-gray-600 mb-2 uppercase">
              About Us
            </h4>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
              ELEVATORS LLP
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-red-600">ELEVATORS LLP</span>,
              the only elevator manufacturing concern in Telangana, is a
              subsidiary of ELEVATORS GROUP. Being one of the leading providers
              of vertical transport, we excel in production, installation,
              maintenance, and modernization of elevators. We manufacture
              customized designs that excel in quality and are affordable. We
              specialize in the latest technology engineering, as well as
              mechanical and microprocessor technology.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Our products are designed and rigorously tested for safety,
              comfort, efficiency, and reliability. We aim to achieve a leading
              position in the market by providing exceptional services to our
              customers. We manufacture competitive and customized products and
              also provide leading services and customer care. We are strongly
              committed to long-term, mutually beneficial relationships with our
              customers.
            </p>

            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">
              Our roots are well spread in AP and Telangana, and we have a
              stronghold over Hyderabad, Vijayawada, Vizag, and Nellore. Our
              clientele includes leading Builders, Developers, and Corporates,
              spread all over India.
            </h3>

            <p className="text-gray-700 leading-relaxed">
              We manufacture elevators for Residential, Commercial, Industrial
              complexes, and Hospitals. Our products are designed to survive
              harsh climates and uncertain power supply conditions. They offer
              superior performance under a wide range of environmental
              conditions.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={about}
              alt="Customized Elevators"
              className="
                rounded-2xl shadow-lg w-full max-w-lg md:max-w-xl lg:max-w-2xl
                object-contain h-auto
                max-h-[300px] sm:max-h-[420px] md:max-h-[560px]
              "
            />
          </div>
        </div>
      </section>

      {/* 🔹 Expert Section (Red Gradient Box) */}
      <section className="bg-gray-100 py-12 px-5 sm:px-10">
        <div className="max-w-6xl mx-auto space-y-10 text-center md:text-left">
          <div className="bg-gradient-to-br from-red-50 to-white border-l-4 border-red-600 p-6 sm:p-8 rounded-md shadow-sm">
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Our experts understand the need and requirement of our customers
              and then tailor the elevator as per the demand. We not only
              customise the elevator but also take care of its installation,
              maintenance, and modernisation.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center md:text-left">
              We Help You Reach Greater Heights
            </h2>
            <button className="bg-red-600 hover:bg-black text-white font-semibold px-8 py-3 rounded-md shadow-md transition duration-300">
              CONTACT US
            </button>
          </div>
        </div>
      </section>

      {/* 🔹 Build Your Own Elevator Section */}
      <section className="bg-gradient-to-br from-[#0B0B4C] to-[#0D47E7] text-white text-center py-20 md:py-28 px-5">
        <p className="uppercase text-xs sm:text-sm font-semibold tracking-wide mb-2 opacity-90">
          Get help with the advanced support!
        </p>

        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          Build your own custom elevator with{" "}
          <span className="text-pink-500">Elevators</span>
        </h2>

        {/* Only two short labels */}
        <div className="mb-8">
          <p className="text-base sm:text-lg font-medium">Customized Elevator</p>
          <p className="text-sm sm:text-base text-gray-200">Get your own style</p>
        </div>

        {/* Hover + Mobile scale glow effect */}
        <button
          onTouchStart={(e) =>
            e.currentTarget.classList.add("scale-110", "shadow-pink-500/50")
          }
          onTouchEnd={(e) =>
            e.currentTarget.classList.remove("scale-110", "shadow-pink-500/50")
          }
          className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-3 rounded-md shadow-lg
          transform transition-transform duration-300 hover:scale-110 hover:shadow-pink-500/50 active:scale-110"
        >
          DESIGN NOW
        </button>
      </section>
    </div>
  );
};

export default About;
