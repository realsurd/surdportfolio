/* eslint-disable @next/next/no-img-element */
import { Send } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export function HeroSection() {
  return (
    <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] translate-x-1/2" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-foreground">I am </span>
            <span className="text-primary">Real_Surd</span>
            <span className="text-foreground">,</span>
            <br />
            <span className="text-foreground">Your </span>
            <span className="bg-linear-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Software Developer
            </span>
          </h1>

          <p className="text-muted-foreground text-sm lg:text-base max-w-2xl mx-auto mb-8 lg:mb-12">
            A Frontend Web3 developer, I specialize in React, Next.js,
            TypeScript with a strong background in blockchain technology and
            decentralized applications (Dapps). I thrive on creating innovative
            solutions that leverage the power of decentralized networks.
          </p>

          {/* Hero Images */}
          <div className="flex justify-center items-end gap-2 sm:gap-4 mb-8 lg:mb-12">
            <div className="w-24 h-32 sm:w-32 sm:h-44 lg:w-40 lg:h-52 rounded-2xl overflow-hidden border-2 border-primary/30 rotate-[-6deg] shadow-lg shadow-primary/20">
              <img
                src="https://res.cloudinary.com/du153mzwk/image/upload/v1768573683/Rectangle_9_kt6g6y.png"
                alt="Developer portrait 1"
                width={160}
                height={208}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-28 h-36 sm:w-36 sm:h-48 lg:w-44 lg:h-56 rounded-2xl overflow-hidden border-2 border-primary/50 z-10 shadow-xl shadow-primary/30">
              <img
                src="https://res.cloudinary.com/du153mzwk/image/upload/v1768573882/developer-working-with-multiple-monitors-tech_ddk64h.jpg"
                alt="Developer portrait 2"
                width={176}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-24 h-32 sm:w-32 sm:h-44 lg:w-40 lg:h-52 rounded-2xl overflow-hidden border-2 border-primary/30 rotate-[6deg] shadow-lg shadow-primary/20">
              <img
                src="https://res.cloudinary.com/du153mzwk/image/upload/v1768573672/Rectangle_9_1_a9lm0z.png"
                alt="Developer portrait 3"
                width={160}
                height={208}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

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
    </section>
  );
}
