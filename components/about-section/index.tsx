/* eslint-disable @next/next/no-img-element */
import { BsArrowReturnRight } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center gap-2 mb-12 justify-center lg:justify-start">
          <BsArrowReturnRight />

          <h2 className="text-2xl lg:text-3xl font-bold text-foreground font-mono">
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-64 h-72 sm:w-72 sm:h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/20">
              <img
                src="https://res.cloudinary.com/du153mzwk/image/upload/v1768573882/developer-working-with-multiple-monitors-tech_ddk64h.jpg"
                alt="About Me Image"
                width={320}
                height={384}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <p className="text-muted-foreground mb-6 text-sm lg:text-base leading-relaxed">
              {`Hello, I'm Real_Surd, a dedicated software developer specializing in
              React, HTML, CSS, and JavaScript. With a passion for crafting
              seamless user experiences, I'm committed to staying at the forefront
              of web development trends.`}
            </p>
            <p className="text-muted-foreground mb-6 text-sm lg:text-base leading-relaxed">
              {`My journey into software development began with a curiosity for the
              digital world, driving me to continually refine my skills through
              hands-on projects and continuous learning. I thrive in collaborative
              environments and enjoy pushing the boundaries of creativity to deliver
              exceptional solutions.`}
            </p>
            <p className="text-muted-foreground mb-8 text-sm lg:text-base leading-relaxed">
              {`When I'm not coding, I'm exploring new technologies, contributing to
              open-source projects, or engaging in continuous learning. I'm excited
              about the possibilities in web development and eager to make a
              meaningful impact through my work.`}
            </p>

            <div className="flex justify-center">
              <button
                href="https://www.instagram.com/therealsurd_?igsh=MTA0OW1obW12YTFlMQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-3 bg-transparent border border-white text-primary hover:bg-linear-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500 hover:text-white hover:border-transparent w-fit rounded-lg transition-all duration-300"
              >
                Hire Me <FaInstagram />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
