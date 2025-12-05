import React from "react";
import elevator from "../Assets/elevator.png";
import { BarChart3, Search, ShieldCheck, Target } from "lucide-react";

const Home = () => {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-[#f3f5fc] min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-10 font-poppins">
        {/* Left Section */}
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-[#1b2534] tracking-tight">
            <span className="block">Connecting You To</span>
            <span className="block text-red-600 mt-1">The Highest Floors</span>
          </h1>

          <h3 className="text-lg font-semibold text-[#1b2534] mb-3">
            RISE to the skies in our fully customised elevators
          </h3>

          <p className="text-[#5f6b7c] mb-8 leading-relaxed">
            <span className="text-red-600 font-semibold">ELEVATOR</span> is one
            of the leading providers of vertical transport solutions. We excel
            in production, installation, maintenance, and modernization of
            elevators. Our elevators are seen in residential and commercial
            places, including hospitals. We are here, there, and everywhere.
          </p>

          <div className="flex items-center gap-6">
            <button className="bg-red-600 hover:bg-black text-white font-semibold px-8 py-3 rounded-md shadow-md transition-all duration-300">
              GET STARTED
            </button>

            <div className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center shadow-lg cursor-pointer group-hover:scale-110 transition-transform duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="white"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="white"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5.25 5.25v13.5L19.5 12 5.25 5.25z"
                    />
                  </svg>
                </div>
                <div className="absolute inset-0 rounded-full bg-pink-500 opacity-50 blur-xl group-hover:opacity-70 transition-all duration-300"></div>
              </div>
              <span className="font-semibold text-[#1b2534]">HOW IT WORKS</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src={elevator}
            alt="Elevator"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </section>

      {/* ===== FEATURE CARDS SECTION ===== */}
      <section className="bg-white py-16 px-6 md:px-20 font-poppins">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-red-500">
            <BarChart3 className="text-red-500 w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1b2534] mb-3">
              Custom Built
            </h3>
            <p className="text-[#5f6b7c] text-sm leading-relaxed">
              We create high quality customized elevators as per the requirement
              of our esteemed customers.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-blue-500">
            <Search className="text-blue-500 w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1b2534] mb-3">
              Fully Automated
            </h3>
            <p className="text-[#5f6b7c] text-sm leading-relaxed">
              To be at par with technology, our elevators are fully automatic
              and convenient to operate.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-yellow-400">
            <ShieldCheck className="text-yellow-400 w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1b2534] mb-3">
              Safety & Security
            </h3>
            <p className="text-[#5f6b7c] text-sm leading-relaxed">
              MNC industry standard safety features are provided. Fitted with
              sensor based doors for reliable protection.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-8 rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-green-500">
            <Target className="text-green-500 w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1b2534] mb-3">
              Affordable Price
            </h3>
            <p className="text-[#5f6b7c] text-sm leading-relaxed">
              Get custom luxury elevators installed at affordable prices and
              enjoy smooth vertical transport.
            </p>
          </div>
        </div>
      </section>

      {/* ===== WHY FEAR STAIRS SECTION ===== */}
      <section className="bg-[#f3f5fc] py-16 px-6 md:px-16 font-poppins">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left Text Section */}
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#5f6b7c] tracking-wider uppercase mb-2">
              Expertise in the field
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1b2534] leading-tight mb-6">
              Why Fear Stairs When <span className="text-red-600">ELEVATOR</span> Is There
            </h2>
            <p className="text-[#5f6b7c] leading-relaxed mb-6">
              <span className="text-red-600 font-semibold">ELEVATOR</span> has
              expertise with innovative designs, operations, assembly and
              mechanisms. Our team has in-depth knowledge of the equipment and
              machine, along with years of hands-on experience in installation,
              maintenance, and repair.
            </p>
            <p className="text-[#5f6b7c] leading-relaxed">
              Our elevators meet the highest safety standards like automatic
              rescue device, overload sensor, and OSG systems integrated within
              the control mechanism.
            </p>
          </div>

          {/* Right Video Section */}
          <div className="flex-1 w-full flex justify-center">
            <div className="w-full max-w-xl aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/_PoAwHJkS_8"
                title="ELEVATOR Company Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
